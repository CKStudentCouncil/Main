// Builds sitemap.xml and robots.txt from the site's public pages and the
// Firestore content behind them. No runtime imports, so tests can run it with
// plain Node. scripts/generate-sitemap.ts fetches the content and writes files.
import type { DocKind, DocShelf, UnitKey } from '../src/types/models';

export { SITE_URL } from '../src/data/seo.ts';

/**
 * Public pages without route parameters, as in src/router/routes.ts.
 * /org/:unit is added once per unit. tests/sitemap.test.mjs checks this list
 * against the router, so a new public page fails the test until it is added.
 */
export const STATIC_PATHS = ['/', '/events', '/org', '/officers', '/history', '/finance', '/publications', '/about', '/complaint'] as const;

/** When each kind of content was last saved (updatedAt, else createdAt). */
export interface ContentStamps {
  /** settings/site: lead text, current term, Instagram handles. */
  settings: Date | null;
  /** Published events. */
  events: Date[];
  /** Published documents with their kind. */
  documents: { kind: DocKind; at: Date }[];
  /** Officers of the current term with their unit. */
  officers: { unit: UnitKey; at: Date }[];
}

export interface SitemapPage {
  path: string;
  lastmod: Date | null;
}

export function latest(dates: (Date | null | undefined)[]): Date | null {
  let best: Date | null = null;
  for (const d of dates) {
    if (d && !Number.isNaN(d.getTime()) && (!best || d > best)) best = d;
  }
  return best;
}

/** Every public page with the newest change to the content it shows. */
export function sitemapPages(opts: {
  units: readonly UnitKey[];
  shelves: Record<DocShelf, { kinds: DocKind[] }>;
  stamps: ContentStamps;
}): SitemapPage[] {
  const { settings, events, documents, officers } = opts.stamps;
  const shelf = (key: DocShelf) => documents.filter((d) => opts.shelves[key].kinds.includes(d.kind)).map((d) => d.at);
  const allOfficers = officers.map((o) => o.at);

  const lastmod: Record<(typeof STATIC_PATHS)[number], Date | null> = {
    // Home shows the lead text and the next events.
    '/': latest([settings, ...events]),
    '/events': latest(events),
    '/org': latest([settings]),
    '/officers': latest([settings, ...allOfficers]),
    // A PDF in the repository, not Firestore content.
    '/history': null,
    '/finance': latest(shelf('finance')),
    '/publications': latest(shelf('publications')),
    '/about': latest([settings]),
    '/complaint': null,
  };

  return [
    ...STATIC_PATHS.map((path) => ({ path, lastmod: lastmod[path] })),
    ...opts.units.map((unit) => ({
      path: `/org/${unit}`,
      lastmod: latest([settings, ...officers.filter((o) => o.unit === unit).map((o) => o.at)]),
    })),
  ];
}

/** W3C datetime in UTC without milliseconds, e.g. 2026-12-13T19:09:08+00:00. */
export function formatLastmod(d: Date): string {
  return d.toISOString().replace(/\.\d{3}Z$/, '+00:00');
}

function escapeXml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
}

function pageUrl(base: string, path: string): string {
  return base.replace(/\/+$/, '') + path;
}

export function renderSitemap(base: string, pages: SitemapPage[]): string {
  const urls = pages.map((p) => {
    const lines = [`    <loc>${escapeXml(pageUrl(base, p.path))}</loc>`];
    if (p.lastmod) lines.push(`    <lastmod>${formatLastmod(p.lastmod)}</lastmod>`);
    return `  <url>\n${lines.join('\n')}\n  </url>`;
  });
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n');
}

export function renderRobots(base: string): string {
  return ['User-agent: *', 'Disallow: /admin', '', `Sitemap: ${pageUrl(base, '/sitemap.xml')}`, ''].join('\n');
}
