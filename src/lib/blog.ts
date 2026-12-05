import type { Locale } from './site-config';

/**
 * Blog post registry: keys, localized slugs and dates only. The article copy
 * lives in `src/content/blog.ts` so client components never bundle it.
 */
export const BLOG_POST_KEYS = ['turnkeyProcess', 'maintenanceScope', 'productStudio'] as const;

export type BlogPostKey = (typeof BLOG_POST_KEYS)[number];

export const BLOG_POST_META: Record<BlogPostKey, { slugs: Record<Locale, string>; published: string; updated: string }> = {
  turnkeyProcess: {
    slugs: {
      en: 'how-a-turnkey-software-project-runs',
      tr: 'anahtar-teslim-yazilim-projesi-nasil-yurur',
    },
    published: '2026-12-05',
    updated: '2026-12-05',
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
    updated: '2026-12-05',
  },
};

export function getBlogPostKeyBySlug(slug: string): BlogPostKey | undefined {
  return BLOG_POST_KEYS.find((key) => BLOG_POST_META[key].slugs.en === slug || BLOG_POST_META[key].slugs.tr === slug);
}
