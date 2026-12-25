import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ProjectDetailView from '@/views/ProjectDetailView';
import { PRODUCT_META_DESCRIPTIONS } from '@/content/products';
import { BRAND_DISPLAY } from '@/lib/brand';
import { PROJECTS, getProjectBySlug } from '@/lib/projects';
import { getProjectHref } from '@/lib/routes';
import { buildPageMetadata } from '@/lib/seo';
import { getProjectCopy, getTranslations } from '@/lib/translations';

const LOCALE = 'en';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ locale: LOCALE, slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {};
  }

  const copy = getProjectCopy(getTranslations(LOCALE), project.key);

  return buildPageMetadata({
    locale: LOCALE,
    title: `${copy.title} — ${copy.tagline} | ${BRAND_DISPLAY[LOCALE]}`,
    description: PRODUCT_META_DESCRIPTIONS[project.key][LOCALE],
    alternates: { en: getProjectHref('en', project.slug), tr: getProjectHref('tr', project.slug) },
  });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return <ProjectDetailView locale={LOCALE} project={project} />;
}
