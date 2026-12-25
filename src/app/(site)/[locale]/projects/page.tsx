import type { Metadata } from 'next';
import ProjectsView from '@/views/ProjectsView';
import { BRAND_DISPLAY } from '@/lib/brand';
import { PROJECTS } from '@/lib/projects';
import { buildBreadcrumbJsonLd, buildItemListJsonLd, buildPageMetadata } from '@/lib/seo';
import { getProjectCopy, getTranslations } from '@/lib/translations';
import { BASE_URL, getLocaleHomeHref, getMainPageHref, getProjectHref } from '@/lib/routes';

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ locale: 'en' }];
}

export async function generateMetadata(): Promise<Metadata> {
  const title = `Our Software Products and Projects | ${BRAND_DISPLAY.en}`;
  const description =
    'Software products designed and built by WowSyler: web platforms, mobile apps, games and developer tools, each with its features, status and technology.';

  return buildPageMetadata({
    locale: 'en',
    title,
    description,
    alternates: {
      en: getMainPageHref('en', 'projects'),
      tr: getMainPageHref('tr', 'projects'),
    },
    keywords: [
      'software projects',
      'case studies',
      'product portfolio',
      'web and mobile products',
      'AI products',
    ],
  });
}

export default function ProjectsPage() {
  const t = getTranslations('en');
  const jsonLd = [
    buildBreadcrumbJsonLd([
      { name: 'Home', url: `${BASE_URL}${getLocaleHomeHref('en')}` },
      { name: 'Projects', url: `${BASE_URL}${getMainPageHref('en', 'projects')}` },
    ]),
    buildItemListJsonLd(
      PROJECTS.map((project) => ({
        name: getProjectCopy(t, project.key).title,
        url: `${BASE_URL}${getProjectHref('en', project.slug)}`,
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
