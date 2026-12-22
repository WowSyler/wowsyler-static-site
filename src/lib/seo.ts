import type { Metadata } from 'next';
import { BRAND_DISPLAY, BRAND_SHORT, LEGAL_COMPANY_NAME } from './brand';
import { PUBLIC_CONTACT_EMAIL } from './contact';
import { BASE_URL, DEFAULT_LOCALE, type Locale } from './site-config';

const LOCALE_CODES: Record<Locale, string> = {
  en: 'en_US',
  tr: 'tr_TR',
};

const CONTENT_LANGUAGE: Record<Locale, string> = {
  en: 'en-US',
  tr: 'tr-TR',
};

export const BRAND_LOGO_PATH = '/icon-512.png';
export const SOCIAL_IMAGE_PATH = '/opengraph-image.png';

/** Share image of a page, rendered by `src/app/social/[...path]/route.tsx` (e.g. `/en/about/` → `/social/en/about.png`). */
export function getSocialImagePath(pagePath: string) {
  return `/social${pagePath.replace(/\/$/, '')}.png`;
}

function getSocialImageUrl(pageUrl: string) {
  return toAbsoluteUrl(getSocialImagePath(new URL(pageUrl).pathname));
}

type PageAlternates = Record<Locale, string>;

type BuildPageMetadataInput = {
  locale: Locale;
  title: string;
  description: string;
  alternates: PageAlternates;
  /** Kept for call-site compatibility; the keywords meta tag is ignored by search engines and no longer emitted. */
  keywords?: string[];
  type?: 'website' | 'article';
};

function toAbsoluteUrl(pathname: string) {
  return pathname.startsWith('http') ? pathname : `${BASE_URL}${pathname}`;
}

const MAX_TITLE_LENGTH = 60;
const MAX_DESCRIPTION_LENGTH = 160;
const MIN_DESCRIPTION_LENGTH = 110;

/**
 * Keeps the title within the length search results display: the long brand suffix
 * is shortened to the short brand, and dropped when even that does not fit.
 */
export function fitTitle(title: string, locale: Locale) {
  const suffix = ` | ${BRAND_DISPLAY[locale]}`;

  if (title.length <= MAX_TITLE_LENGTH || !title.endsWith(suffix)) {
    return title;
  }

  const base = title.slice(0, -suffix.length);
  const short = `${base} | ${BRAND_SHORT}`;

  return short.length <= MAX_TITLE_LENGTH ? short : base;
}

/** Trims a description to whole sentences that fit a search snippet, falling back to a word boundary. */
export function clampDescription(text: string, max = MAX_DESCRIPTION_LENGTH) {
  if (text.length <= max) {
    return text;
  }

  // Split only at sentence ends followed by whitespace, so "2.5D" or ".NET" stay intact.
  const sentences = text.split(/(?<=[.!?])\s+/);
  let result = '';

  for (const sentence of sentences) {
    const next = result ? `${result} ${sentence}` : sentence;
    if (next.length > max) {
      break;
    }
    result = next;
  }

  if (result.length >= MIN_DESCRIPTION_LENGTH) {
    return result;
  }

  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s.,;:—–-]+$/, '')}…`;
}

export function buildPageMetadata({
  locale,
  title: rawTitle,
  description: rawDescription,
  alternates,
  type = 'website',
}: BuildPageMetadataInput): Metadata {
  const title = fitTitle(rawTitle, locale);
  const description = clampDescription(rawDescription);
  const canonical = toAbsoluteUrl(alternates[locale]);
  const imageUrl = getSocialImageUrl(canonical);

  return {
    title,
    description,
    authors: [{ name: BRAND_DISPLAY[locale], url: BASE_URL }],
    creator: BRAND_SHORT,
    publisher: LEGAL_COMPANY_NAME,
    category: locale === 'en' ? 'Corporate software development' : 'Kurumsal yazılım geliştirme',
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
    alternates: {
      canonical,
      languages: {
        en: toAbsoluteUrl(alternates.en),
        tr: toAbsoluteUrl(alternates.tr),
        'x-default': toAbsoluteUrl(alternates[DEFAULT_LOCALE]),
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: BRAND_DISPLAY[locale],
      locale: LOCALE_CODES[locale],
      alternateLocale: locale === 'en' ? [LOCALE_CODES.tr] : [LOCALE_CODES.en],
      type,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    },
  };
}

export const ORGANIZATION_ID = `${BASE_URL}/#organization`;
const ORGANIZATION_FOUNDER = 'Ozan Küçük';

/** Public profiles that identify the same organization. Add new profiles here as they are created. */
const ORGANIZATION_SAME_AS = ['https://github.com/WowSyler', 'https://apps.apple.com/app/id6838862696'];

const ORGANIZATION_KNOWS_ABOUT: Record<Locale, string[]> = {
  en: [
    'Turnkey software development',
    'Web application development',
    'Mobile app development',
    'AI agents and automation',
    'Game development',
    'Software maintenance and support',
  ],
  tr: [
    'Anahtar teslim yazılım geliştirme',
    'Web uygulama geliştirme',
    'Mobil uygulama geliştirme',
    'Yapay zeka ajanları ve otomasyon',
    'Oyun geliştirme',
    'Yazılım bakım ve destek',
  ],
};

export function buildOrganizationJsonLd(locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Corporation',
    '@id': ORGANIZATION_ID,
    name: BRAND_DISPLAY[locale],
    alternateName: BRAND_SHORT,
    legalName: LEGAL_COMPANY_NAME,
    url: BASE_URL,
    logo: toAbsoluteUrl(BRAND_LOGO_PATH),
    image: toAbsoluteUrl(SOCIAL_IMAGE_PATH),
    inLanguage: CONTENT_LANGUAGE[locale],
    description:
      locale === 'en'
        ? `${BRAND_DISPLAY.en} is a software studio that ships its own web, mobile and game products and delivers turnkey software projects with ongoing maintenance and support.`
        : `${BRAND_DISPLAY.tr}; kendi web, mobil ve oyun ürünlerini geliştiren, anahtar teslim yazılım projelerini bakım ve destekle birlikte teslim eden bir yazılım stüdyosudur.`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'İstanbul',
      addressCountry: 'TR',
    },
    areaServed: 'Worldwide',
    founder: { '@type': 'Person', name: ORGANIZATION_FOUNDER },
    sameAs: ORGANIZATION_SAME_AS,
    knowsAbout: ORGANIZATION_KNOWS_ABOUT[locale],
    contactPoint: {
      '@type': 'ContactPoint',
      ...(PUBLIC_CONTACT_EMAIL ? { email: PUBLIC_CONTACT_EMAIL } : {}),
      contactType: 'customer service',
      availableLanguage: ['Turkish', 'English'],
    },
  };
}

export function buildWebsiteJsonLd(locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${BASE_URL}/#website`,
    url: BASE_URL,
    name: BRAND_DISPLAY[locale],
    alternateName: BRAND_SHORT,
    inLanguage: CONTENT_LANGUAGE[locale],
    publisher: {
      '@id': `${BASE_URL}/#organization`,
    },
  };
}

type BreadcrumbItem = {
  name: string;
  url: string;
};

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

type SoftwareJsonLdInput = {
  locale: Locale;
  name: string;
  description: string;
  /** Canonical page describing the product on this site. */
  pageUrl: string;
  kind: 'web' | 'mobile' | 'game' | 'platform';
  /** Public product site or store listing, when one exists. */
  externalUrl?: string;
  operatingSystem?: string;
  /** Set only for released products that cost nothing. */
  isFree?: boolean;
  features?: string[];
  /** Site-relative paths of real product captures. */
  screenshots?: string[];
};

const SOFTWARE_TYPE: Record<SoftwareJsonLdInput['kind'], string | string[]> = {
  web: 'WebApplication',
  mobile: 'MobileApplication',
  // Google ignores a lone VideoGame type for software results; it has to be co-typed.
  game: ['VideoGame', 'MobileApplication'],
  platform: 'SoftwareApplication',
};

const SOFTWARE_CATEGORY: Record<SoftwareJsonLdInput['kind'], string> = {
  web: 'WebApplication',
  mobile: 'MobileApplication',
  game: 'GameApplication',
  platform: 'DeveloperApplication',
};

/** Product markup that ties each product back to the organization as its author and publisher. */
export function buildSoftwareJsonLd({
  locale,
  name,
  description,
  pageUrl,
  kind,
  externalUrl,
  operatingSystem,
  isFree,
  features,
  screenshots,
}: SoftwareJsonLdInput) {
  const defaultOs = kind === 'web' || kind === 'platform' ? 'Web' : 'iOS, Android';

  return {
    '@context': 'https://schema.org',
    '@type': SOFTWARE_TYPE[kind],
    name,
    description,
    url: pageUrl,
    image: getSocialImageUrl(pageUrl),
    ...(externalUrl ? { sameAs: externalUrl } : {}),
    ...(isFree ? { offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } } : {}),
    ...(features?.length ? { featureList: features } : {}),
    ...(screenshots?.length ? { screenshot: screenshots.map(toAbsoluteUrl) } : {}),
    applicationCategory: SOFTWARE_CATEGORY[kind],
    operatingSystem: operatingSystem ?? defaultOs,
    inLanguage: CONTENT_LANGUAGE[locale],
    author: { '@id': ORGANIZATION_ID },
    publisher: { '@id': ORGANIZATION_ID },
  };
}

type ServiceJsonLdInput = {
  locale: Locale;
  name: string;
  description: string;
  pageUrl: string;
};

export function buildServiceJsonLd({ locale, name, description, pageUrl }: ServiceJsonLdInput) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    serviceType: name,
    description,
    url: pageUrl,
    inLanguage: CONTENT_LANGUAGE[locale],
    areaServed: 'Worldwide',
    provider: { '@id': ORGANIZATION_ID },
  };
}

export function buildFaqJsonLd(items: Array<{ q: string; a: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
}

export function buildItemListJsonLd(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: item.url,
    })),
  };
}

type ArticleJsonLdInput = {
  locale: Locale;
  headline: string;
  description: string;
  pageUrl: string;
  published: string;
  updated: string;
};

export function buildArticleJsonLd({ locale, headline, description, pageUrl, published, updated }: ArticleJsonLdInput) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline,
    description,
    url: pageUrl,
    mainEntityOfPage: pageUrl,
    datePublished: published,
    dateModified: updated,
    inLanguage: CONTENT_LANGUAGE[locale],
    image: getSocialImageUrl(pageUrl),
    author: { '@id': ORGANIZATION_ID },
    publisher: { '@id': ORGANIZATION_ID },
  };
}
