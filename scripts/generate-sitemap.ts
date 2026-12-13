// Writes dist/spa/sitemap.xml and dist/spa/robots.txt after `quasar build`.
// lastmod comes from the published content in Firestore, read the way a
// visitor reads it, so drafts never show. If Firestore can't be reached the
// sitemap is still written, without lastmod, so a deploy never fails on it.
// SITE_URL overrides the address (default https://www.cksc.tw).
import { existsSync, writeFileSync } from 'node:fs';
import { deleteApp, initializeApp } from 'firebase/app';
import { collection, doc, getDoc, getDocs, getFirestore, query, where, type Timestamp } from 'firebase/firestore/lite';
import { FIREBASE_CONFIG } from '../src/data/firebase.ts';
import { DEFAULT_SETTINGS, DOC_SHELVES, UNITS } from '../src/data/org.ts';
import type { DocKind, UnitKey } from '../src/types/models';
import { SITE_URL, renderRobots, renderSitemap, sitemapPages, type ContentStamps } from './sitemap.ts';

const dist = 'dist/spa';
const base = process.env.SITE_URL || SITE_URL;

if (!existsSync(`${dist}/index.html`)) {
  console.error('sitemap: dist/spa/index.html not found; run quasar build first');
  process.exit(1);
}

interface Saved {
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

function savedAt(data: Saved): Date | null {
  const t = data.updatedAt ?? data.createdAt;
  return t && typeof t.toDate === 'function' ? t.toDate() : null;
}

async function readStamps(): Promise<ContentStamps> {
  const app = initializeApp(FIREBASE_CONFIG, 'sitemap');
  const db = getFirestore(app);
  try {
    const settingsSnap = await getDoc(doc(db, 'settings', 'site'));
    const settings = settingsSnap.exists() ? (settingsSnap.data() as Saved & { currentTerm?: string }) : null;
    const term = settings?.currentTerm || DEFAULT_SETTINGS.currentTerm;

    // Visitors may only list published events and documents (firestore.rules).
    const published = where('status', '==', 'published');
    const [events, documents, officers] = await Promise.all([
      getDocs(query(collection(db, 'events'), published)),
      getDocs(query(collection(db, 'documents'), published)),
      getDocs(query(collection(db, 'officers'), where('term', '==', term))),
    ]);

    const stamps: ContentStamps = {
      settings: settings ? savedAt(settings) : null,
      events: [],
      documents: [],
      officers: [],
    };
    for (const d of events.docs) {
      const at = savedAt(d.data() as Saved);
      if (at) stamps.events.push(at);
    }
    for (const d of documents.docs) {
      const data = d.data() as Saved & { kind: DocKind };
      const at = savedAt(data);
      if (at) stamps.documents.push({ kind: data.kind, at });
    }
    for (const d of officers.docs) {
      const data = d.data() as Saved & { unit: UnitKey };
      const at = savedAt(data);
      if (at) stamps.officers.push({ unit: data.unit, at });
    }
    console.log(
      `sitemap: read ${events.size} events, ${documents.size} documents and ${officers.size} officers (term ${term}) from Firestore`,
    );
    return stamps;
  } finally {
    await deleteApp(app);
  }
}

async function withTimeout<T>(task: Promise<T>, ms: number): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      task,
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new Error(`timed out after ${ms / 1000}s`)), ms);
      }),
    ]);
  } finally {
    clearTimeout(timer);
  }
}

let stamps: ContentStamps = { settings: null, events: [], documents: [], officers: [] };
let failed = false;
try {
  stamps = await withTimeout(readStamps(), 30_000);
} catch (err) {
  failed = true;
  console.warn(`sitemap: could not read Firestore (${err instanceof Error ? err.message : String(err)}); writing it without lastmod`);
}

const pages = sitemapPages({ units: UNITS.map((u) => u.key), shelves: DOC_SHELVES, stamps });
writeFileSync(`${dist}/sitemap.xml`, renderSitemap(base, pages));
writeFileSync(`${dist}/robots.txt`, renderRobots(base));
console.log(`sitemap: wrote ${pages.length} pages to sitemap.xml and robots.txt for ${base}`);
// A request that timed out may still be open; don't wait for it.
if (failed) process.exit(0);
