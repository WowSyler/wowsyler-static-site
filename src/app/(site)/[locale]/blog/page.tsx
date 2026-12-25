import type { Metadata } from 'next';
import BlogIndexView from '@/views/BlogIndexView';
import { BRAND_DISPLAY } from '@/lib/brand';
import { LOCALES, getBlogIndexHref } from '@/lib/routes';
import { buildPageMetadata } from '@/lib/seo';
import { getTranslations } from '@/lib/translations';

type Props = { params: Promise<{ locale: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const currentLocale = locale === 'en' ? 'en' : 'tr';
  const t = getTranslations(currentLocale);

  return buildPageMetadata({
    locale: currentLocale,
    title: `${t.blog.heading} | ${BRAND_DISPLAY[currentLocale]}`,
    description: t.blog.metaDescription,
    alternates: { en: getBlogIndexHref('en'), tr: getBlogIndexHref('tr') },
  });
}

export default async function BlogPage({ params }: Props) {
  const { locale } = await params;

  return <BlogIndexView locale={locale === 'en' ? 'en' : 'tr'} />;
}
