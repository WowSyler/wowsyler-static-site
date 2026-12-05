import type { Metadata } from 'next';
import FislyView from '@/views/FislyView';
import { buildFislyMetadata, getFislyHref } from '@/lib/fisly';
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

  return buildFislyMetadata('app', locale === 'en' ? 'en' : 'tr');
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  const currentLocale = locale === 'en' ? 'en' : 'tr';
  const project = PROJECTS.find((item) => item.key === 'giderGelir');
  const copy = getProjectCopy(getTranslations(currentLocale), 'giderGelir');
  const jsonLd = [
    buildBreadcrumbJsonLd([
      { name: currentLocale === 'en' ? 'Home' : 'Ana Sayfa', url: `${BASE_URL}${getLocaleHomeHref(currentLocale)}` },
      { name: 'Fisly', url: `${BASE_URL}${getFislyHref(currentLocale)}` },
    ]),
    buildSoftwareJsonLd({
      locale: currentLocale,
      name: copy.title,
      description: copy.desc,
      pageUrl: `${BASE_URL}${getFislyHref(currentLocale)}`,
      kind: 'mobile',
      externalUrl: project?.storeUrl,
    }),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <FislyView />
    </>
  );
}
