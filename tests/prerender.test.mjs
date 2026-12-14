// Pre-render tests. Run with: npm run test:prerender (no browser or network needed).
// The browser half (scripts/prerender.ts) runs in the build itself.
import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { canonicalUrl, clip, DEFAULT_TITLE, pageMeta, SITE_URL } from '../src/data/seo.ts';
import { outputFiles, renderPageHtml } from '../scripts/prerender-html.ts';

// The shape Quasar writes: minified, unquoted attributes, scripts in the head.
const TEMPLATE =
  '<!DOCTYPE html><html lang=zh-Hant-TW><head><meta charset=utf-8><title>建中班聯會</title>' +
  '<meta name=keywords content="建中, CKSC"><meta name=description content="Official website">' +
  '<meta property=og:site_name content=建中班聯會><meta property=og:title content="Official website">' +
  '<meta property=og:description content="Latest announcements"><meta property=og:locale content=zh_TW>' +
  '<script type=module crossorigin src=/assets/index-A1.js></script>' +
  '<link rel=modulepreload crossorigin href=/assets/firebase-B2.js>' +
  '<link rel=stylesheet crossorigin href=/assets/index-C3.css></head><body><div id=q-app></div></body></html>';

const META = {
  title: '活動｜建中班聯會',
  description: '即將舉行與已結束的活動 "A & B"',
  canonical: 'https://www.cksc.tw/events',
  noindex: false,
};

function page(overrides = {}) {
  return { path: '/events', html: '<main><h1>活動</h1><p>$& $1 舞會</p></main>', meta: META, links: [], ...overrides };
}

const count = (s, re) => (s.match(re) ?? []).length;

describe('page meta', () => {
  test('titles pages and falls back to the site title', () => {
    assert.equal(pageMeta({ name: 'events', path: '/events', title: '活動' }).title, '活動｜建中班聯會');
    assert.equal(pageMeta({ name: 'home', path: '/' }).title, DEFAULT_TITLE);
  });

  test('canonical is on www.cksc.tw without a trailing slash', () => {
    assert.equal(SITE_URL, 'https://www.cksc.tw');
    assert.equal(canonicalUrl('/'), 'https://www.cksc.tw/');
    assert.equal(canonicalUrl('/org/it/'), 'https://www.cksc.tw/org/it');
    assert.equal(pageMeta({ name: 'org', path: '/org' }).canonical, 'https://www.cksc.tw/org');
  });

  test('unit pages use the unit name and its first paragraph', () => {
    const meta = pageMeta({ name: 'unit', path: '/org/it', unit: { name: '資訊股', about: '資訊股負責網站。' } });
    assert.equal(meta.title, '資訊股｜建中班聯會');
    assert.equal(meta.description, '資訊股負責網站。');
  });

  test('not-found and staff pages are not indexed', () => {
    for (const name of ['not-found', 'admin', 'admin-login', null]) {
      const meta = pageMeta({ name, path: '/x' });
      assert.equal(meta.noindex, true, String(name));
      assert.equal(meta.canonical, null);
    }
  });

  test('long descriptions are cut at a clause', () => {
    const long = '一二三四五六七八九十，'.repeat(30);
    const out = clip(long);
    assert.ok(out.length <= 151, `${out.length}`);
    assert.ok(out.endsWith('…'));
    assert.equal(clip('  短句\n 兩行 '), '短句 兩行');
  });
});

describe('output files', () => {
  const all = ['/', '/events', '/org', '/org/it', '/org/chair'];

  test('home is index.html, other pages are name.html', () => {
    assert.deepEqual(outputFiles('/', all), ['index.html']);
    assert.deepEqual(outputFiles('/events', all), ['events.html']);
    assert.deepEqual(outputFiles('/org/it', all), ['org/it.html']);
  });

  test('a page that is also a folder gets folder/index.html too', () => {
    assert.deepEqual(outputFiles('/org', all), ['org.html', 'org/index.html']);
  });
});

describe('page HTML', () => {
  test('puts the rendered markup in #q-app and keeps the app scripts', () => {
    const html = renderPageHtml(TEMPLATE, page());
    assert.ok(html.includes('<div id="q-app"><main><h1>活動</h1><p>$& $1 舞會</p></main></div>'));
    assert.ok(html.includes('<script type=module crossorigin src=/assets/index-A1.js></script>'));
    assert.ok(html.includes('<meta name=keywords'));
    assert.ok(html.includes('og:site_name'));
  });

  test('replaces title, description and og tags once each, and adds canonical', () => {
    const html = renderPageHtml(TEMPLATE, page());
    assert.equal(count(html, /<title>/g), 1);
    assert.ok(html.includes('<title>活動｜建中班聯會</title>'));
    assert.equal(count(html, /name="?description/g), 1);
    assert.ok(html.includes('<meta name="description" content="即將舉行與已結束的活動 &quot;A &amp; B&quot;">'));
    assert.equal(count(html, /og:title/g), 1);
    assert.equal(count(html, /og:description/g), 1);
    assert.ok(html.includes('<link rel="canonical" href="https://www.cksc.tw/events">'));
    assert.ok(html.includes('<meta property="og:url" content="https://www.cksc.tw/events">'));
    assert.ok(!html.includes('Official website'));
    assert.ok(!html.includes('noindex'));
    // Still right after <meta charset>.
    assert.ok(html.indexOf('<meta charset=utf-8><title>') > 0);
  });

  test("adds the page's own chunks once and nothing from other sites", () => {
    const html = renderPageHtml(
      TEMPLATE,
      page({
        links: [
          { rel: 'stylesheet', href: '/assets/index-C3.css' },
          { rel: 'stylesheet', href: '/assets/EventsPage-D4.css' },
          { rel: 'stylesheet', href: '/assets/EventsPage-D4.css' },
          { rel: 'modulepreload', href: '/assets/EventsPage-E5.js' },
          { rel: 'stylesheet', href: 'https://fonts.example.com/x.css' },
          { rel: 'modulepreload', href: '//cdn.example.com/x.js' },
        ],
      }),
    );
    assert.equal(count(html, /index-C3\.css/g), 1);
    assert.equal(count(html, /EventsPage-D4\.css/g), 1);
    assert.ok(html.includes('<link rel="stylesheet" href="/assets/EventsPage-D4.css"></head>') || html.includes('EventsPage-E5.js"></head>'));
    assert.ok(html.includes('<link rel="modulepreload" crossorigin href="/assets/EventsPage-E5.js">'));
    assert.ok(!html.includes('example.com'));
  });

  test('works with quoted attributes too', () => {
    const quoted = TEMPLATE.replace('<div id=q-app></div>', '<div id="q-app"></div>');
    assert.ok(renderPageHtml(quoted, page()).includes('<div id="q-app"><main>'));
  });

  test('refuses a template without the app root', () => {
    assert.throws(() => renderPageHtml(TEMPLATE.replace('<div id=q-app></div>', ''), page()), /q-app/);
  });
});
