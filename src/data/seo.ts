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


export interface Crumb {
  name: string;
  url: string;
}

export interface PageMeta {
  title: string;
  description: string;
  /** Absolute canonical address, or null for pages that should not be indexed. */
  canonical: string | null;
  noindex: boolean;
  /** Home, then the page's parents, then the page; empty for home and unindexed pages. */
  breadcrumbs: Crumb[];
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
  const canonical = noindex ? null : canonicalUrl(page.path);
  const breadcrumbs: Crumb[] = [];
  if (canonical && title) {
    breadcrumbs.push({ name: '首頁', url: canonicalUrl('/') });
    if (page.unit) breadcrumbs.push({ name: '組織', url: canonicalUrl('/org') });
    breadcrumbs.push({ name: title, url: canonical });
  }
  return {
    title: title ? `${title}｜${SITE_NAME}` : DEFAULT_TITLE,
    description: clip(page.unit?.about || page.description || DEFAULT_DESCRIPTION),
    canonical,
    noindex,
    breadcrumbs,
  };
}

const ORG_ID = `${SITE_URL}/#organization`;

/**
 * schema.org data for search results: who runs the site (Organization), the
 * site's name (WebSite, which Google shows above the result) and the page's
 * place in the site (BreadcrumbList).
 */
export function structuredData(meta: PageMeta): Record<string, unknown> {
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Organization',
      '@id': ORG_ID,
      name: '臺北市立建國高級中學班聯會',
      alternateName: [SITE_NAME, 'CKSC'],
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/apple-touch-icon.png`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: '南海路56號',
        addressLocality: '中正區',
        addressRegion: '臺北市',
        addressCountry: 'TW',
      },
      parentOrganization: {
        '@type': 'HighSchool',
        name: '臺北市立建國高級中學',
        url: 'https://www.ck.tp.edu.tw/',
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: SITE_NAME,
      alternateName: ['臺北市立建國高級中學班聯會', 'CKSC'],
      url: `${SITE_URL}/`,
      inLanguage: 'zh-Hant-TW',
      publisher: { '@id': ORG_ID },
    },
  ];
  if (meta.breadcrumbs.length) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: meta.breadcrumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: c.url })),
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}

/** JSON for a <script type="application/ld+json">, safe to put inside HTML. */
export function structuredDataJson(meta: PageMeta): string {
  return JSON.stringify(structuredData(meta)).replace(/</g, '\\u003c');
}
