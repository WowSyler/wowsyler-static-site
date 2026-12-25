import type { Metadata } from 'next';
import ContactView from '@/views/ContactView';
import { BRAND_DISPLAY } from '@/lib/brand';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { BASE_URL, getLocaleHomeHref, getMainPageHref } from '@/lib/routes';

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ locale: 'en' }];
}

export async function generateMetadata(): Promise<Metadata> {
  const title = `Contact Us About Your Software Project | ${BRAND_DISPLAY.en}`;
  const description =
    'Contact WowSyler about a web, mobile, AI or game project. Tell us your goal and get a reply within 24 hours, then a written proposal split into parts.';

  return buildPageMetadata({
    locale: 'en',
    title,
    description,
    alternates: {
      en: getMainPageHref('en', 'contact'),
      tr: getMainPageHref('tr', 'contact'),
    },
    keywords: [
      'contact software company',
      'software project consultation',
      'request software proposal',
      'software discovery call',
      'engineering partner contact',
    ],
  });
}

export default function ContactPage() {
  const jsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', url: `${BASE_URL}${getLocaleHomeHref('en')}` },
    { name: 'Contact', url: `${BASE_URL}${getMainPageHref('en', 'contact')}` },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ContactView />
    </>
  );
}
