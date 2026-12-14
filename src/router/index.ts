import { defineRouter } from '#q-app';
import { createRouter, createWebHashHistory, createWebHistory } from 'vue-router';
import { UNIT_ABOUT } from 'src/data/about';
import { unitOf } from 'src/data/org';
import { pageMeta, structuredDataJson, type PageMeta } from 'src/data/seo';
import { authState, hasRole, initAuth } from 'src/services/auth';
import { installSnapshot, recordMeta } from 'src/services/prerender';
import routes from './routes';

/** Sets <meta>, <link> and og: tags in the head, adding or removing them as needed. */
function setHeadTag(selector: string, tag: 'meta' | 'link', attrs: Record<string, string> | null) {
  let el = document.head.querySelector<HTMLElement>(selector);
  if (!attrs) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement(tag);
    document.head.appendChild(el);
  }
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
}

/** The page's schema.org data, in one <script type="application/ld+json">. */
function setStructuredData(json: string | null) {
  document.head.querySelectorAll('script[type="application/ld+json"]').forEach((el) => el.remove());
  if (!json) return;
  const el = document.createElement('script');
  el.type = 'application/ld+json';
  el.id = 'ld-json';
  el.textContent = json;
  document.head.appendChild(el);
}

function applyMeta(meta: PageMeta) {
  document.title = meta.title;
  setHeadTag('meta[name="description"]', 'meta', { name: 'description', content: meta.description });
  setHeadTag('meta[property="og:title"]', 'meta', { property: 'og:title', content: meta.title });
  setHeadTag('meta[property="og:description"]', 'meta', { property: 'og:description', content: meta.description });
  setHeadTag('meta[property="og:url"]', 'meta', meta.canonical ? { property: 'og:url', content: meta.canonical } : null);
  setHeadTag('link[rel="canonical"]', 'link', meta.canonical ? { rel: 'canonical', href: meta.canonical } : null);
  setHeadTag('meta[name="robots"]', 'meta', meta.noindex ? { name: 'robots', content: 'noindex' } : null);
  setStructuredData(meta.noindex ? null : structuredDataJson(meta));
  recordMeta(meta);
}

export default defineRouter(function () {
  const createHistory = import.meta.env.QUASAR_VUE_ROUTER_MODE === 'history' ? createWebHistory : createWebHashHistory;

  const router = createRouter({
    scrollBehavior: (to, from, saved) => {
      if (saved) return saved;
      // Filter changes on the same page keep the scroll position.
      if (to.path === from.path) return false;
      return { left: 0, top: 0 };
    },
    routes,
    history: createHistory(import.meta.env.QUASAR_VUE_ROUTER_BASE),
  });

  // Staff pages: wait for the restored session, then check the role ladder.
  // This is only navigation; firestore.rules is what actually protects data.
  router.beforeEach(async (to) => {
    const required = [...to.matched].reverse().find((r) => r.meta.role)?.meta.role;
    if (!required) return true;
    await initAuth();
    if (!authState.staff) return { name: 'admin-login', query: { redirect: to.fullPath } };
    if (!hasRole(required)) return { name: 'admin' };
    return true;
  });

  // Title, description and canonical for search engines and link previews;
  // scripts/prerender.ts bakes the same tags into each page's HTML.
  router.afterEach((to) => {
    const unit = to.name === 'unit' ? unitOf(to.params.unit as string) : undefined;
    applyMeta(
      pageMeta({
        name: unit || to.name !== 'unit' ? to.name : 'not-found',
        path: to.path,
        title: to.meta.title,
        description: to.meta.description,
        unit: unit && { name: unit.name, about: UNIT_ABOUT[unit.key]?.[0] ?? '' },
      }),
    );
  });

  installSnapshot(router);

  return router;
});
