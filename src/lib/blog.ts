import type { Locale } from './site-config';

/**
 * Blog post registry: keys, localized slugs and dates only. The article copy
 * lives in `src/content/blog.ts` so client components never bundle it.
 */
export const BLOG_POST_KEYS = [
  'mobileAppCost',
  'softwareCost',
  'dotnetVsNode',
  'ssrVsCsr',
  'saasArchitecture',
  'selfHostedVsCloud',
  'turnkeyProcess',
  'maintenanceScope',
  'productStudio',
] as const;

export type BlogPostKey = (typeof BLOG_POST_KEYS)[number];

export const BLOG_POST_META: Record<BlogPostKey, { slugs: Record<Locale, string>; published: string; updated: string }> = {
  mobileAppCost: {
    slugs: {
      en: 'how-much-does-it-cost-to-build-a-mobile-app',
      tr: 'mobil-uygulama-yaptirma-maliyeti',
    },
    published: '2026-12-25',
    updated: '2026-12-25',
  },
  softwareCost: {
    slugs: {
      en: 'how-much-does-custom-software-development-cost',
      tr: 'ozel-yazilim-gelistirme-maliyeti-ne-kadar',
    },
    published: '2026-12-10',
    updated: '2026-12-25',
  },
  dotnetVsNode: {
    slugs: {
      en: 'dotnet-vs-nodejs-for-backend-development',
      tr: 'dotnet-mi-nodejs-mi-backend-gelistirme',
    },
    published: '2026-12-10',
    updated: '2026-12-25',
  },
  ssrVsCsr: {
    slugs: {
      en: 'nextjs-ssr-vs-csr-for-seo',
      tr: 'nextjs-ssr-mi-csr-mi-seo',
    },
    published: '2026-12-10',
    updated: '2026-12-25',
  },
  saasArchitecture: {
    slugs: {
      en: 'how-to-build-a-scalable-saas-architecture',
      tr: 'olceklenebilir-saas-mimarisi-nasil-kurulur',
    },
    published: '2026-12-10',
    updated: '2026-12-10',
  },
  selfHostedVsCloud: {
    slugs: {
      en: 'self-hosted-vs-cloud-infrastructure',
      tr: 'self-hosted-mi-bulut-mu-altyapi-secimi',
    },
    published: '2026-12-10',
    updated: '2026-12-25',
  },
  turnkeyProcess: {
    slugs: {
      en: 'how-a-turnkey-software-project-runs',
      tr: 'anahtar-teslim-yazilim-projesi-nasil-yurur',
    },
    published: '2026-12-05',
    updated: '2026-12-25',
  },
  maintenanceScope: {
    slugs: {
      en: 'what-software-maintenance-and-support-covers',
      tr: 'yazilim-bakim-ve-destek-neleri-kapsar',
    },
    published: '2026-12-05',
    updated: '2026-12-05',
  },
  productStudio: {
    slugs: {
      en: 'why-we-build-our-own-products',
      tr: 'neden-kendi-urunlerimizi-gelistiriyoruz',
    },
    published: '2026-12-05',
    updated: '2026-12-25',
  },
};

export function getBlogPostKeyBySlug(slug: string): BlogPostKey | undefined {
  return BLOG_POST_KEYS.find((key) => BLOG_POST_META[key].slugs.en === slug || BLOG_POST_META[key].slugs.tr === slug);
}
