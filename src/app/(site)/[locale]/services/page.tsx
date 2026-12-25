import type { Metadata } from 'next';
import ServicesView from '@/views/ServicesView';
import { BRAND_DISPLAY } from '@/lib/brand';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { BASE_URL, getLocaleHomeHref, getMainPageHref } from '@/lib/routes';

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ locale: 'en' }];
}

export async function generateMetadata(): Promise<Metadata> {
  const title = `Software Development Services | ${BRAND_DISPLAY.en}`;
  const description =
    'Software development services from one team: turnkey projects, web and SaaS, mobile apps, AI agents, games, backend, DevOps and ongoing maintenance.';

  return buildPageMetadata({
    locale: 'en',
    title,
    description,
    alternates: {
      en: getMainPageHref('en', 'services'),
      tr: getMainPageHref('tr', 'services'),
    },
    keywords: [
      'software development services',
      'web development services',
      'mobile app development services',
      'AI development services',
      'DevOps consulting',
    ],
  });
}

export default function ServicesPage() {
  const jsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', url: `${BASE_URL}${getLocaleHomeHref('en')}` },
    { name: 'Services', url: `${BASE_URL}${getMainPageHref('en', 'services')}` },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ServicesView />
    </>
  );
}
