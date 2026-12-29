import { FISLY_PAGE_KEYS, getFislyHref } from './fisly';
import { NOVADERMIQ_PAGE_KEYS, getNovaDermIQHref } from './novadermiq';
import { CARPARKING_PAGE_KEYS, getCarParkingHref } from './carparking';
import { LEGAL_PAGE_CONFIG } from './legal';
import { BLOG_POST_KEYS, BLOG_POST_META, getBlogPostKeyBySlug, type BlogPostKey } from './blog';
import { PROJECTS } from './projects';
import { SERVICE_KEYS, SERVICE_SLUGS, getServiceKeyBySlug, type ServiceKey } from './services';
import { BASE_URL, DEFAULT_LOCALE, LOCALES, type Locale } from './site-config';

export { BASE_URL, DEFAULT_LOCALE, LOCALES };
export type { Locale };

export const MAIN_PAGE_SLUGS = {
  about: { en: 'about', tr: 'hakkimizda' },
  services: { en: 'services', tr: 'hizmetler' },
  projects: { en: 'projects', tr: 'projeler' },
  contact: { en: 'contact', tr: 'iletisim' },
} as const;

export type MainPageKey = keyof typeof MAIN_PAGE_SLUGS;

export function getLocaleHomeHref(locale: Locale) {
  return `/${locale}/`;
}

export function getMainPageHref(locale: Locale, page: MainPageKey) {
  return `/${locale}/${MAIN_PAGE_SLUGS[page][locale]}/`;
}

export function getServiceHref(locale: Locale, service: ServiceKey) {
  return `${getMainPageHref(locale, 'services')}${SERVICE_SLUGS[service][locale]}/`;
}

/** Project detail pages use the same slug in both locales. */
export function getProjectHref(locale: Locale, slug: string) {
  return `${getMainPageHref(locale, 'projects')}${slug}/`;
}

export function getBlogIndexHref(locale: Locale) {
  return `/${locale}/blog/`;
}

export function getBlogPostHref(locale: Locale, post: BlogPostKey) {
  return `${getBlogIndexHref(locale)}${BLOG_POST_META[post].slugs[locale]}/`;
}

/**
 * Slug mappings for pages that have different URL slugs per locale.
 * Other pages use the same slug in both locales.
 */
const SLUG_MAP: Record<string, Record<Locale, string>> = {
  about: MAIN_PAGE_SLUGS.about,
  hakkimizda: MAIN_PAGE_SLUGS.about,
  services: MAIN_PAGE_SLUGS.services,
  hizmetler: MAIN_PAGE_SLUGS.services,
  projects: MAIN_PAGE_SLUGS.projects,
  projeler: MAIN_PAGE_SLUGS.projects,
  contact: MAIN_PAGE_SLUGS.contact,
  iletisim: MAIN_PAGE_SLUGS.contact,
  pdpl: LEGAL_PAGE_CONFIG.pdpl.slugs,
  kvkk: LEGAL_PAGE_CONFIG.pdpl.slugs,
  'privacy-policy': LEGAL_PAGE_CONFIG.privacyPolicy.slugs,
  'gizlilik-politikasi': LEGAL_PAGE_CONFIG.privacyPolicy.slugs,
  'cookie-policy': LEGAL_PAGE_CONFIG.cookiePolicy.slugs,
  'cerez-politikasi': LEGAL_PAGE_CONFIG.cookiePolicy.slugs,
  'legal-information': LEGAL_PAGE_CONFIG.legalInformation.slugs,
  'yasal-bilgiler': LEGAL_PAGE_CONFIG.legalInformation.slugs,
};

/**
 * Given a pathname like `/tr/hakkimizda` and a target locale, returns the
 * equivalent URL in the target locale (e.g. `/en/about`).
 */
export function getAlternateUrl(currentPath: string, targetLocale: Locale): string {
  // Normalize: remove trailing slash, split by "/"
  const parts = currentPath.replace(/\/$/, '').split('/').filter(Boolean);
  const slug = parts[1]; // e.g. "about", "hakkimizda", "services", undefined

  if (!slug) {
    return `/${targetLocale}/`;
  }

  const childSlug = parts[2];

  if (childSlug) {
    // Nested pages whose child slug is localized: map it instead of copying it verbatim.
    const serviceKey = SLUG_MAP[slug] === MAIN_PAGE_SLUGS.services ? getServiceKeyBySlug(childSlug) : undefined;
    if (serviceKey) {
      return getServiceHref(targetLocale, serviceKey);
    }

    const postKey = slug === 'blog' ? getBlogPostKeyBySlug(childSlug) : undefined;
    if (postKey) {
      return getBlogPostHref(targetLocale, postKey);
    }

    if (SLUG_MAP[slug] === MAIN_PAGE_SLUGS.projects) {
      return getProjectHref(targetLocale, childSlug);
    }
  }

  const mapped = SLUG_MAP[slug];

  if (!mapped) {
    // Same slug in both locales (e.g. `fisly/privacy`): keep the whole path, only swap the locale.
    return `/${targetLocale}/${parts.slice(1).join('/')}/`;
  }

  return `/${targetLocale}/${mapped[targetLocale]}/`;
}

/** Returns all sitemap entries for building sitemap.xml */
export interface SitemapEntry {
  url: string;
  lastModified: string;
  changefreq: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority: number;
  alternates: {
    languages: Record<string, string>;
  };
}

/**
 * Date of the last meaningful content change, used as sitemap `lastmod`.
 * Bump it (or set `lastModified` on a single group) when page content changes;
 * a build-time timestamp would tell crawlers every page changed on every deploy.
 */
const CONTENT_LAST_MODIFIED = '2026-12-22';
/** Main, service, product and Car Parking Trainer pages were rewritten later than the rest. */
const CORE_PAGES_LAST_MODIFIED = '2026-12-29';
/** Privacy and cookie policies of the company site. */
const PRIVACY_LAST_MODIFIED = '2026-12-28';

type SitemapGroup = {
  lastModified?: string;
  paths: Record<Locale, string>;
  changefreq: SitemapEntry['changefreq'];
  priority: number;
};

const SITEMAP_GROUPS: SitemapGroup[] = [
  {
    lastModified: CORE_PAGES_LAST_MODIFIED,
    paths: {
      en: getLocaleHomeHref('en'),
      tr: getLocaleHomeHref('tr'),
    },
    changefreq: 'weekly',
    priority: 1.0,
  },
  {
    lastModified: CORE_PAGES_LAST_MODIFIED,
    paths: {
      en: getMainPageHref('en', 'about'),
      tr: getMainPageHref('tr', 'about'),
    },
    changefreq: 'monthly',
    priority: 0.8,
  },
  {
    lastModified: CORE_PAGES_LAST_MODIFIED,
    paths: {
      en: getMainPageHref('en', 'services'),
      tr: getMainPageHref('tr', 'services'),
    },
    changefreq: 'monthly',
    priority: 0.8,
  },
  {
    lastModified: CORE_PAGES_LAST_MODIFIED,
    paths: {
      en: getMainPageHref('en', 'projects'),
      tr: getMainPageHref('tr', 'projects'),
    },
    changefreq: 'weekly',
    priority: 0.9,
  },
  {
    lastModified: CORE_PAGES_LAST_MODIFIED,
    paths: {
      en: getMainPageHref('en', 'contact'),
      tr: getMainPageHref('tr', 'contact'),
    },
    changefreq: 'yearly',
    priority: 0.6,
  },
  {
    paths: {
      en: `/en/${LEGAL_PAGE_CONFIG.pdpl.slugs.en}/`,
      tr: `/tr/${LEGAL_PAGE_CONFIG.pdpl.slugs.tr}/`,
    },
    changefreq: 'yearly',
    priority: 0.4,
  },
  {
    lastModified: PRIVACY_LAST_MODIFIED,
    paths: {
      en: `/en/${LEGAL_PAGE_CONFIG.privacyPolicy.slugs.en}/`,
      tr: `/tr/${LEGAL_PAGE_CONFIG.privacyPolicy.slugs.tr}/`,
    },
    changefreq: 'yearly',
    priority: 0.4,
  },
  {
    lastModified: PRIVACY_LAST_MODIFIED,
    paths: {
      en: `/en/${LEGAL_PAGE_CONFIG.cookiePolicy.slugs.en}/`,
      tr: `/tr/${LEGAL_PAGE_CONFIG.cookiePolicy.slugs.tr}/`,
    },
    changefreq: 'yearly',
    priority: 0.4,
  },
  {
    paths: {
      en: `/en/${LEGAL_PAGE_CONFIG.legalInformation.slugs.en}/`,
      tr: `/tr/${LEGAL_PAGE_CONFIG.legalInformation.slugs.tr}/`,
    },
    changefreq: 'yearly',
    priority: 0.4,
  },
  ...FISLY_PAGE_KEYS.map((page) => ({
    paths: { en: getFislyHref('en', page), tr: getFislyHref('tr', page) },
    changefreq: 'monthly' as const,
    priority: page === 'app' ? 0.8 : 0.4,
  })),
  ...NOVADERMIQ_PAGE_KEYS.map((page) => ({
    paths: { en: getNovaDermIQHref('en', page), tr: getNovaDermIQHref('tr', page) },
    changefreq: 'monthly' as const,
    priority: page === 'app' ? 0.8 : 0.4,
  })),
  ...CARPARKING_PAGE_KEYS.map((page) => ({
    lastModified: page === 'app' ? CORE_PAGES_LAST_MODIFIED : undefined,
    paths: { en: getCarParkingHref('en', page), tr: getCarParkingHref('tr', page) },
    changefreq: 'monthly' as const,
    priority: page === 'app' ? 0.8 : 0.4,
  })),
  ...SERVICE_KEYS.map((service) => ({
    lastModified: CORE_PAGES_LAST_MODIFIED,
    paths: { en: getServiceHref('en', service), tr: getServiceHref('tr', service) },
    changefreq: 'monthly' as const,
    priority: 0.9,
  })),
  ...PROJECTS.map((project) => ({
    lastModified: CORE_PAGES_LAST_MODIFIED,
    paths: { en: getProjectHref('en', project.slug), tr: getProjectHref('tr', project.slug) },
    changefreq: 'monthly' as const,
    priority: 0.7,
  })),
  {
    lastModified: CORE_PAGES_LAST_MODIFIED,
    paths: { en: getBlogIndexHref('en'), tr: getBlogIndexHref('tr') },
    changefreq: 'weekly',
    priority: 0.7,
  },
  ...BLOG_POST_KEYS.map((post) => ({
    lastModified: BLOG_POST_META[post].updated,
    paths: { en: getBlogPostHref('en', post), tr: getBlogPostHref('tr', post) },
    changefreq: 'yearly' as const,
    priority: 0.6,
  })),
];

export const SITEMAP_ENTRIES: SitemapEntry[] = SITEMAP_GROUPS.flatMap(({ paths, changefreq, priority, lastModified }) =>
  LOCALES.map((locale) => ({
    url: `${BASE_URL}${paths[locale]}`,
    lastModified: lastModified ?? CONTENT_LAST_MODIFIED,
    changefreq,
    priority,
    alternates: {
      languages: {
        en: `${BASE_URL}${paths.en}`,
        tr: `${BASE_URL}${paths.tr}`,
        'x-default': `${BASE_URL}${paths[DEFAULT_LOCALE]}`,
      },
    },
  })),
);
