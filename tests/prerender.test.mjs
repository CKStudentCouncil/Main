// Pre-render tests. Run with: npm run test:prerender (no browser or network needed).
// The browser half (scripts/prerender.ts) runs in the build itself.
import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { canonicalUrl, clip, DEFAULT_TITLE, pageMeta, SITE_URL, structuredData } from '../src/data/seo.ts';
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
  breadcrumbs: [
    { name: '首頁', url: 'https://www.cksc.tw/' },
    { name: '活動', url: 'https://www.cksc.tw/events' },
  ],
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

describe('structured data', () => {
  test('unit pages sit under 組織 in the breadcrumb', () => {
    const meta = pageMeta({ name: 'unit', path: '/org/it', unit: { name: '資訊股', about: '負責網站。' } });
    assert.deepEqual(
      meta.breadcrumbs.map((c) => [c.name, c.url]),
      [
        ['首頁', 'https://www.cksc.tw/'],
        ['組織', 'https://www.cksc.tw/org'],
        ['資訊股', 'https://www.cksc.tw/org/it'],
      ],
    );
  });

  test('home and unindexed pages have no breadcrumb', () => {
    assert.deepEqual(pageMeta({ name: 'home', path: '/' }).breadcrumbs, []);
    assert.deepEqual(pageMeta({ name: 'not-found', path: '/x', title: '找不到頁面' }).breadcrumbs, []);
  });

  test('names the council, the site and the page trail', () => {
    const data = structuredData(META);
    const types = data['@graph'].map((n) => n['@type']);
    assert.deepEqual(types, ['Organization', 'WebSite', 'BreadcrumbList']);
    const [org, site, trail] = data['@graph'];
    assert.equal(org.url, 'https://www.cksc.tw/');
    assert.equal(org.parentOrganization.name, '臺北市立建國高級中學');
    assert.equal(site.name, '建中班聯會');
    assert.deepEqual(trail.itemListElement.at(-1), { '@type': 'ListItem', position: 2, name: '活動', item: META.canonical });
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

  test('bakes in the structured data once, safe inside a script tag', () => {
    const tricky = { ...META, breadcrumbs: [{ name: '</script><b>', url: META.canonical }] };
    const out = renderPageHtml(TEMPLATE, page({ meta: tricky }));
    assert.equal(count(out, /application\/ld\+json/g), 1);
    const json = out.match(/<script type="application\/ld\+json" id="ld-json">([\s\S]*?)<\/script>/)[1];
    assert.ok(!json.includes('</'), 'no closing tag inside the JSON');
    assert.equal(JSON.parse(json)['@graph'][2].itemListElement[0].name, '</script><b>');
    // Rendering twice (a template that already has the data) still leaves one copy.
    assert.equal(count(renderPageHtml(out.replace(/<div id="q-app">[\s\S]*<\/div><\/body>/, '<div id=q-app></div></body>'), page()), /ld\+json/g), 1);
  });

  test('unindexed pages get no structured data', () => {
    const out = renderPageHtml(TEMPLATE, page({ meta: { ...META, canonical: null, noindex: true, breadcrumbs: [] } }));
    assert.equal(count(out, /ld\+json/g), 0);
  });

  test('works with quoted attributes too', () => {
    const quoted = TEMPLATE.replace('<div id=q-app></div>', '<div id="q-app"></div>');
    assert.ok(renderPageHtml(quoted, page()).includes('<div id="q-app"><main>'));
  });

  test('refuses a template without the app root', () => {
    assert.throws(() => renderPageHtml(TEMPLATE.replace('<div id=q-app></div>', ''), page()), /q-app/);
  });
});
