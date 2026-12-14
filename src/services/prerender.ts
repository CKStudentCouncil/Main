// Hooks for the build's pre-render step (scripts/prerender.ts). That script
// opens each public page in headless Chrome with window.__CKSC_PRERENDER__ set,
// waits for the page's Firestore reads to finish, and saves the HTML. In a
// visitor's browser the flag is never set and everything here is a no-op.
import { nextTick } from 'vue';
import type { Router } from 'vue-router';
import type { PageMeta } from 'src/data/seo';

export interface Snapshot {
  /** Inner HTML of #q-app. */
  html: string;
  meta: PageMeta;
  /** Stylesheets and module preloads Vite added for this page's chunks. */
  links: { rel: string; href: string }[];
  /** A Firestore read failed, so the page shows an error or empty state. */
  failed: boolean;
}

declare global {
  interface Window {
    __CKSC_PRERENDER__?: boolean;
    __ckscSnapshot?: () => Promise<Snapshot>;
  }
}

export const prerendering = typeof window !== 'undefined' && window.__CKSC_PRERENDER__ === true;

let pending = 0;
let failures = 0;
let currentMeta: PageMeta | null = null;

/** Counts a Firestore read so the snapshot waits for it. Returns the same promise. */
export function track<T>(task: Promise<T>): Promise<T> {
  if (!prerendering) return task;
  pending++;
  task
    .then(
      () => undefined,
      () => {
        failures++;
      },
    )
    .finally(() => {
      pending--;
    });
  return task;
}

export function recordMeta(meta: PageMeta): void {
  currentMeta = meta;
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Lets scripts/prerender.ts ask for the rendered page once its data is in. */
export function installSnapshot(router: Router): void {
  if (!prerendering) return;
  window.__ckscSnapshot = async () => {
    await router.isReady();
    // Quiet for 300 ms: a page may start a second read when the first ends
    // (a unit page reads the settings, then that term's officers).
    const deadline = Date.now() + 20_000;
    for (let quiet = 0; quiet < 3; ) {
      if (Date.now() > deadline) throw new Error(`still waiting on ${pending} Firestore reads after 20s`);
      await sleep(100);
      const mounted = !!document.getElementById('q-app')?.firstElementChild;
      quiet = pending === 0 && mounted ? quiet + 1 : 0;
    }
    await nextTick();
    const root = document.getElementById('q-app');
    if (!root || !currentMeta) throw new Error('the app did not render');
    const links = [...document.head.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"], link[rel="modulepreload"]')]
      .map((l) => ({ rel: l.rel, href: l.getAttribute('href') ?? '' }))
      .filter((l) => l.href);
    return { html: root.innerHTML, meta: currentMeta, links, failed: failures > 0 };
  };
}
