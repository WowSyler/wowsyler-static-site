import type { Metadata } from 'next';
import ProjectsView from '@/views/ProjectsView';
import { BRAND_DISPLAY } from '@/lib/brand';
import { PROJECTS } from '@/lib/projects';
import { buildBreadcrumbJsonLd, buildItemListJsonLd, buildPageMetadata } from '@/lib/seo';
import { getProjectCopy, getTranslations } from '@/lib/translations';
import { BASE_URL, getLocaleHomeHref, getMainPageHref, getProjectHref } from '@/lib/routes';

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ locale: 'tr' }];
}

export async function generateMetadata(): Promise<Metadata> {
  const title = `Yazılım Ürünlerimiz ve Projelerimiz | ${BRAND_DISPLAY.tr}`;
  const description =
    'WowSyler’ın tasarlayıp geliştirdiği yazılım ürünleri: web platformları, mobil uygulamalar, oyunlar ve geliştirici araçları; özellik ve durumlarıyla.';

  return buildPageMetadata({
    locale: 'tr',
    title,
    description,
    alternates: {
      en: getMainPageHref('en', 'projects'),
      tr: getMainPageHref('tr', 'projects'),
    },
    keywords: [
      'yazılım projeleri',
      'referans projeler',
      'ürün portföyü',
      'web ve mobil ürünler',
      'yapay zeka ürünleri',
    ],
  });
}

export default function ProjelerPage() {
  const t = getTranslations('tr');
  const jsonLd = [
    buildBreadcrumbJsonLd([
      { name: 'Ana Sayfa', url: `${BASE_URL}${getLocaleHomeHref('tr')}` },
      { name: 'Projeler', url: `${BASE_URL}${getMainPageHref('tr', 'projects')}` },
    ]),
    buildItemListJsonLd(
      PROJECTS.map((project) => ({
        name: getProjectCopy(t, project.key).title,
        url: `${BASE_URL}${getProjectHref('tr', project.slug)}`,
      })),
    ),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ProjectsView />
    </>
  );
}
