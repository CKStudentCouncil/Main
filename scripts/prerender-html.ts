// Turns a rendered page into a static HTML file for GitHub Pages. Its only
// runtime import is src/data/seo.ts, which has none, so tests can run it with
// plain Node. scripts/prerender.ts does the rendering and writing.
import { structuredDataJson, type PageMeta } from '../src/data/seo.ts';

export interface RenderedPage {
  /** Route path without the deploy base, e.g. /org/it. */
  path: string;
  /** Inner HTML of #q-app after the page's data loaded. */
  html: string;
  meta: PageMeta;
  /** <link> tags Vite added while loading the page (its CSS and JS chunks). */
  links: { rel: string; href: string }[];
}

/**
 * Files to write for a path, relative to dist/spa. GitHub Pages answers
 * /events with events.html (status 200, no redirect). A path that is also a
 * folder (/org, because of /org/it) gets org/index.html too, in case Pages
 * sends /org to /org/ instead.
 */
export function outputFiles(path: string, allPaths: readonly string[]): string[] {
  const clean = path.replace(/^\/+|\/+$/g, '');
  if (!clean) return ['index.html'];
  const files = [`${clean}.html`];
  if (allPaths.some((p) => p.replace(/^\/+/, '').startsWith(`${clean}/`))) files.push(`${clean}/index.html`);
  return files;
}

export function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// Tags this step owns. Quasar minifies index.html, so quotes may be missing.
const OWNED_TAGS = [
  /<title>[\s\S]*?<\/title>/gi,
  /<meta\s[^>]*\b(?:name|property)=["']?(?:description|robots|og:title|og:description|og:url)["']?[\s>][^>]*>/gi,
  /<link\s[^>]*\brel=["']?canonical["']?[\s>][^>]*>/gi,
  /<script\s[^>]*\btype=["']?application\/ld\+json["']?[^>]*>[\s\S]*?<\/script>/gi,
];
const APP_ROOT = /<div\s+id=["']?q-app["']?\s*>\s*<\/div>/i;

function headTags(meta: PageMeta): string {
  const tags = [
    `<title>${escapeHtml(meta.title)}</title>`,
    `<meta name="description" content="${escapeHtml(meta.description)}">`,
    `<meta property="og:title" content="${escapeHtml(meta.title)}">`,
    `<meta property="og:description" content="${escapeHtml(meta.description)}">`,
  ];
  if (meta.canonical) {
    tags.push(`<link rel="canonical" href="${escapeHtml(meta.canonical)}">`);
    tags.push(`<meta property="og:url" content="${escapeHtml(meta.canonical)}">`);
  }
  if (meta.noindex) tags.push('<meta name="robots" content="noindex">');
  else tags.push(`<script type="application/ld+json" id="ld-json">${structuredDataJson(meta)}</script>`);
  return tags.join('');
}

/** The built index.html with this page's head tags, chunk links and markup. */
export function renderPageHtml(template: string, page: RenderedPage): string {
  if (!APP_ROOT.test(template)) throw new Error('prerender: <div id="q-app"></div> not found in index.html');
  if (!/<head>/i.test(template)) throw new Error('prerender: <head> not found in index.html');

  let out = template;
  for (const re of OWNED_TAGS) out = out.replace(re, '');

  // Only same-site chunks; the browser may have added Google's scripts too.
  const known = new Set([...out.matchAll(/\bhref=["']?([^"'\s>]+)/g)].map((m) => m[1]));
  const links = page.links
    .filter((l) => (l.rel === 'stylesheet' || l.rel === 'modulepreload') && /^\/[^/]/.test(l.href) && !known.has(l.href))
    .filter((l, i, all) => all.findIndex((o) => o.href === l.href) === i)
    .map((l) =>
      l.rel === 'stylesheet'
        ? `<link rel="stylesheet" href="${escapeHtml(l.href)}">`
        : `<link rel="modulepreload" crossorigin href="${escapeHtml(l.href)}">`,
    )
    .join('');

  // After <meta charset>, which must stay near the top of the file.
  const charset = /<meta\s+charset=[^>]*>/i;
  out = charset.test(out)
    ? out.replace(charset, (m) => m + headTags(page.meta))
    : out.replace(/<head>/i, (m) => m + headTags(page.meta));
  out = out.replace(/<\/head>/i, (m) => links + m);
  // A function, so "$" in the page's text is not read as a replacement pattern.
  return out.replace(APP_ROOT, () => `<div id="q-app">${page.html}</div>`);
}
