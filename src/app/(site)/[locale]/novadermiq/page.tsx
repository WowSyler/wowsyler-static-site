import type { Metadata } from 'next';
import NovaDermIQView from '@/views/NovaDermIQView';
import { buildNovaDermIQMetadata, getNovaDermIQHref } from '@/lib/novadermiq';
import { PROJECTS } from '@/lib/projects';
import { buildBreadcrumbJsonLd, buildSoftwareJsonLd } from '@/lib/seo';
import { getProjectCopy, getTranslations } from '@/lib/translations';
import { BASE_URL, LOCALES, getLocaleHomeHref } from '@/lib/routes';

type Props = {
  params: Promise<{ locale: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;

  return buildNovaDermIQMetadata('app', locale === 'en' ? 'en' : 'tr');
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  const currentLocale = locale === 'en' ? 'en' : 'tr';
  const project = PROJECTS.find((item) => item.key === 'glowScan');
  const copy = getProjectCopy(getTranslations(currentLocale), 'glowScan');
  const jsonLd = [
    buildBreadcrumbJsonLd([
      { name: currentLocale === 'en' ? 'Home' : 'Ana Sayfa', url: `${BASE_URL}${getLocaleHomeHref(currentLocale)}` },
      { name: 'NovaDermIQ', url: `${BASE_URL}${getNovaDermIQHref(currentLocale)}` },
    ]),
    buildSoftwareJsonLd({
      locale: currentLocale,
      name: copy.title,
      description: copy.desc,
      pageUrl: `${BASE_URL}${getNovaDermIQHref(currentLocale)}`,
      kind: 'mobile',
      externalUrl: project?.storeUrl,
    }),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <NovaDermIQView />
    </>
  );
}
