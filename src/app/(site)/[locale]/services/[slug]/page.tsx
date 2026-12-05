import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ServiceDetailView from '@/views/ServiceDetailView';
import { SERVICE_CONTENT } from '@/content/services';
import { BRAND_DISPLAY } from '@/lib/brand';
import { getServiceHref } from '@/lib/routes';
import { buildPageMetadata } from '@/lib/seo';
import { SERVICE_KEYS, SERVICE_SLUGS, getServiceKeyBySlug } from '@/lib/services';

const LOCALE = 'en';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_KEYS.map((key) => ({ locale: LOCALE, slug: SERVICE_SLUGS[key][LOCALE] }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const key = getServiceKeyBySlug(slug);

  if (!key) {
    return {};
  }

  const content = SERVICE_CONTENT[key][LOCALE];

  return buildPageMetadata({
    locale: LOCALE,
    title: `${content.metaTitle} | ${BRAND_DISPLAY[LOCALE]}`,
    description: content.metaDescription,
    alternates: { en: getServiceHref('en', key), tr: getServiceHref('tr', key) },
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const key = getServiceKeyBySlug(slug);

  if (!key || SERVICE_SLUGS[key][LOCALE] !== slug) {
    notFound();
  }

  return <ServiceDetailView locale={LOCALE} serviceKey={key} />;
}
