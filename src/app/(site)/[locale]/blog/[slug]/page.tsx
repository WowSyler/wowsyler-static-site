import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import BlogPostView from '@/views/BlogPostView';
import { BLOG_POSTS } from '@/content/blog';
import { BLOG_POST_KEYS, BLOG_POST_META, getBlogPostKeyBySlug } from '@/lib/blog';
import { BRAND_DISPLAY } from '@/lib/brand';
import { LOCALES, getBlogPostHref } from '@/lib/routes';
import { buildPageMetadata } from '@/lib/seo';

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    BLOG_POST_KEYS.map((key) => ({ locale, slug: BLOG_POST_META[key].slugs[locale] })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const currentLocale = locale === 'en' ? 'en' : 'tr';
  const key = getBlogPostKeyBySlug(slug);

  if (!key) {
    return {};
  }

  const post = BLOG_POSTS[key][currentLocale];

  return buildPageMetadata({
    locale: currentLocale,
    title: `${post.title} | ${BRAND_DISPLAY[currentLocale]}`,
    description: post.description,
    alternates: { en: getBlogPostHref('en', key), tr: getBlogPostHref('tr', key) },
    type: 'article',
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { locale, slug } = await params;
  const currentLocale = locale === 'en' ? 'en' : 'tr';
  const key = getBlogPostKeyBySlug(slug);

  if (!key || BLOG_POST_META[key].slugs[currentLocale] !== slug) {
    notFound();
  }

  return <BlogPostView locale={currentLocale} postKey={key} />;
}
