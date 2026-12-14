// Title, description and canonical address for each page. The router applies
// them on every navigation, and the build's pre-render step
// (scripts/prerender.ts) writes them into each page's HTML so search engines
// see them without running JavaScript. No runtime imports, so Node scripts
// and tests can use this file directly.

/** The site's one address; canonical links and the sitemap use it. */
export const SITE_URL = 'https://www.cksc.tw';

export const SITE_NAME = '建中班聯會';
export const DEFAULT_TITLE = '建中班聯會｜臺北市立建國高級中學班聯會';
export const DEFAULT_DESCRIPTION =
  '臺北市立建國高級中學班聯會官方網站：近期活動、行政部門、班代大會與評議委員會的組織與幹部、預決算與刊物，以及學生申訴窗口。';

export interface PageMeta {
  title: string;
  description: string;
  /** Absolute canonical address, or null for pages that should not be indexed. */
  canonical: string | null;
  noindex: boolean;
}

export interface PageInput {
  /** Route name; 'not-found' and admin routes are not indexed. */
  name: string | symbol | null | undefined;
  /** Path without the deploy base, e.g. /org/it. */
  path: string;
  title?: string | undefined;
  description?: string | undefined;
  /** For /org/:unit: the unit's name and the first paragraph about it. */
  unit?: { name: string; about: string } | undefined;
}

/** Collapses whitespace and cuts at about 150 characters on a sentence or clause. */
export function clip(text: string, max = 150): string {
  const flat = text.replace(/\s+/g, ' ').trim();
  if (flat.length <= max) return flat;
  const cut = flat.slice(0, max);
  const stop = Math.max(cut.lastIndexOf('。'), cut.lastIndexOf('，'), cut.lastIndexOf('、'));
  return (stop > max / 2 ? cut.slice(0, stop) : cut) + '…';
}

export function canonicalUrl(path: string): string {
  const clean = '/' + path.replace(/^\/+|\/+$/g, '');
  return SITE_URL + (clean === '/' ? '/' : clean);
}

export function pageMeta(page: PageInput): PageMeta {
  const name = typeof page.name === 'string' ? page.name : '';
  const noindex = !name || name === 'not-found' || name.startsWith('admin');
  const title = page.unit?.name ?? page.title;
  return {
    title: title ? `${title}｜${SITE_NAME}` : DEFAULT_TITLE,
    description: clip(page.unit?.about || page.description || DEFAULT_DESCRIPTION),
    canonical: noindex ? null : canonicalUrl(page.path),
    noindex,
  };
}
