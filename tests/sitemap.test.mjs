// Sitemap tests. Run with: npm run test:sitemap (no emulator or network needed).
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, test } from 'node:test';
import { STATIC_PATHS, formatLastmod, renderRobots, renderSitemap, sitemapPages } from '../scripts/sitemap.ts';

const SHELVES = { finance: { kinds: ['budget', 'accounts'] }, publications: { kinds: ['publication'] } };
const day = (n) => new Date(Date.UTC(2026, 11, n, 4, 0, 0));
const empty = { settings: null, events: [], documents: [], officers: [] };

function byPath(pages) {
  return Object.fromEntries(pages.map((p) => [p.path, p.lastmod]));
}

/** Paths of the public routes in src/router/routes.ts, comments removed. */
function publicRoutePaths() {
  const source = readFileSync(new URL('../src/router/routes.ts', import.meta.url), 'utf8')
    .split('\n')
    .filter((line) => !line.trim().startsWith('//'))
    .join('\n');
  const publicPart = source.slice(0, source.indexOf("path: '/admin/login'"));
  // Named routes only: redirects for old links carry no name.
  return [...publicPart.matchAll(/path: '([^']*)',\s*name: '([^']+)'/g)]
    .map((m) => m[1])
    .filter((p) => !p.includes(':catchAll'))
    .map((p) => '/' + p);
}

describe('sitemap pages', () => {
  test('lists every public page in the router', () => {
    const routes = publicRoutePaths();
    assert.ok(routes.includes('/org/:unit'), 'router still has /org/:unit');
    assert.deepEqual(
      [...routes.filter((p) => p !== '/org/:unit')].sort(),
      [...STATIC_PATHS].sort(),
    );
  });

  test('adds one page per unit and no admin pages', () => {
    const pages = sitemapPages({ units: ['chair', 'it'], shelves: SHELVES, stamps: empty });
    const paths = pages.map((p) => p.path);
    assert.deepEqual(paths.slice(-2), ['/org/chair', '/org/it']);
    assert.ok(!paths.some((p) => p.startsWith('/admin')));
    assert.ok(pages.every((p) => p.lastmod === null));
  });

  test('takes lastmod from the newest content each page shows', () => {
    const pages = byPath(
      sitemapPages({
        units: ['chair', 'it'],
        shelves: SHELVES,
        stamps: {
          settings: day(1),
          events: [day(3), day(5)],
          documents: [
            { kind: 'budget', at: day(4) },
            { kind: 'accounts', at: day(6) },
            { kind: 'publication', at: day(2) },
          ],
          officers: [
            { unit: 'chair', at: day(7) },
            { unit: 'it', at: day(2) },
          ],
        },
      }),
    );
    assert.deepEqual(pages['/'], day(5));
    assert.deepEqual(pages['/events'], day(5));
    assert.deepEqual(pages['/finance'], day(6));
    assert.deepEqual(pages['/publications'], day(2));
    assert.deepEqual(pages['/officers'], day(7));
    assert.deepEqual(pages['/org/chair'], day(7));
    assert.deepEqual(pages['/org/it'], day(2));
    assert.deepEqual(pages['/org'], day(1));
    assert.deepEqual(pages['/about'], day(1));
    assert.equal(pages['/complaint'], null);
  });
});

describe('rendering', () => {
  test('writes a sitemap with absolute URLs and lastmod only where known', () => {
    const xml = renderSitemap('https://www.cksc.tw/', [
      { path: '/', lastmod: day(5) },
      { path: '/complaint', lastmod: null },
    ]);
    assert.ok(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'));
    assert.match(xml, /<loc>https:\/\/www\.cksc\.tw\/<\/loc>\n    <lastmod>2026-12-05T04:00:00\+00:00<\/lastmod>/);
    assert.match(xml, /<loc>https:\/\/www\.cksc\.tw\/complaint<\/loc>\n  <\/url>/);
    assert.equal(xml.match(/<url>/g).length, 2);
  });

  test('formats lastmod as a W3C datetime', () => {
    assert.equal(formatLastmod(new Date('2026-12-13T19:09:08.123Z')), '2026-12-13T19:09:08+00:00');
  });

  test('robots.txt keeps crawlers out of the staff console and points to the sitemap', () => {
    assert.equal(renderRobots('https://www.cksc.tw'), 'User-agent: *\nDisallow: /admin\n\nSitemap: https://www.cksc.tw/sitemap.xml\n');
  });
});
