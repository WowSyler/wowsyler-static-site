import Link from 'next/link';
import ContactCta from '@/components/ContactCta';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import JsonLd from '@/components/JsonLd';
import PageHero from '@/components/PageHero';
import { BRAND_DISPLAY } from '@/lib/brand';
import {
  PROJECTS,
  PROJECT_STATUS_STYLES,
  type ProjectCategory,
  type ProjectDefinition,
  type ProjectStatus,
} from '@/lib/projects';
import { BASE_URL, getLocaleHomeHref, getMainPageHref, getProjectHref, getServiceHref } from '@/lib/routes';
import { buildBreadcrumbJsonLd, buildSoftwareJsonLd } from '@/lib/seo';
import { getServicesForProject } from '@/lib/services';
import type { Locale } from '@/lib/site-config';
import { getProjectCopy, getTranslations } from '@/lib/translations';

type Props = { locale: Locale; project: ProjectDefinition };

export default function ProjectDetailView({ locale, project }: Props) {
  const t = getTranslations(locale);
  const copy = getProjectCopy(t, project.key);
  const pageUrl = `${BASE_URL}${getProjectHref(locale, project.slug)}`;
  const projectsHref = getMainPageHref(locale, 'projects');
  const statusLabels: Record<ProjectStatus, string> = {
    live: t.projects.statusLive,
    dev: t.projects.statusDev,
    planned: t.projects.statusPlanned,
  };
  const statusStyle = PROJECT_STATUS_STYLES[project.status];
  const categoryLabels: Record<ProjectCategory, string> = {
    web: t.projects.categoryWeb,
    mobile: t.projects.categoryMobile,
    game: t.projects.categoryGame,
    platform: t.projects.categoryPlatform,
  };
  const platform =
    project.category === 'mobile' || project.category === 'game' ? t.projects.platformMobile : t.projects.platformWeb;
  const facts = [
    { label: t.projects.categoryLabel, value: categoryLabels[project.category] },
    { label: t.projects.statusLabel, value: statusLabels[project.status] },
    { label: t.projects.platformLabel, value: platform },
    { label: t.projects.developerLabel, value: BRAND_DISPLAY[locale] },
    ...(project.url ? [{ label: t.projects.websiteLabel, value: new URL(project.url).hostname }] : []),
  ];
  // Same-category products first, so every product page links to its closest siblings.
  const otherProducts = [
    ...PROJECTS.filter((item) => item.key !== project.key && item.category === project.category),
    ...PROJECTS.filter((item) => item.key !== project.key && item.category !== project.category),
  ].slice(0, 4);
  const relatedServices = getServicesForProject(project.key);
  // Only published products get an outbound reference; unreleased ones have no public address yet.
  const externalUrl = project.status === 'live' ? (project.storeUrl ?? project.url) : undefined;

  const jsonLd = [
    buildBreadcrumbJsonLd([
      { name: t.nav.home, url: `${BASE_URL}${getLocaleHomeHref(locale)}` },
      { name: t.nav.projects, url: `${BASE_URL}${projectsHref}` },
      { name: copy.title, url: pageUrl },
    ]),
    buildSoftwareJsonLd({
      locale,
      name: copy.title,
      description: copy.desc,
      pageUrl,
      kind: project.category,
      externalUrl,
    }),
  ];

  return (
    <div style={{ background: '#F8FAFC', minHeight: '100vh' }}>
      <JsonLd data={jsonLd} />
      <Header />
      <main>
      <PageHero
        badge={t.projects.detailBadge}
        title={copy.title}
        subtitle={copy.tagline}
        crumbs={[
          { label: t.nav.home, href: getLocaleHomeHref(locale) },
          { label: t.nav.projects, href: projectsHref },
          { label: copy.title },
        ]}
      />

      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="flex flex-wrap items-center gap-3 mb-8">
            <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#94A3B8' }}>
              {t.projects.statusLabel}
            </span>
            <span
              className="px-3 py-1 rounded-full text-xs font-semibold"
              style={{ background: statusStyle.bg, color: statusStyle.fg }}
            >
              {statusLabels[project.status]}
            </span>
          </div>

          <h2 className="text-2xl font-bold mb-4" style={{ color: '#0A2342' }}>
            {t.projects.overviewTitle}
          </h2>
          <p className="text-base leading-relaxed mb-10" style={{ color: '#475569' }}>
            {copy.desc}
          </p>

          <h2 className="text-2xl font-bold mb-4" style={{ color: '#0A2342' }}>
            {t.projects.engineeringTitle}
          </h2>
          <p className="text-base leading-relaxed mb-10" style={{ color: '#475569' }}>
            {copy.long}
          </p>

          <h2 className="text-2xl font-bold mb-4" style={{ color: '#0A2342' }}>
            {t.projects.techStack}
          </h2>
          <ul className="flex flex-wrap gap-2 mb-10">
            {project.tech.map((tech) => (
              <li
                key={tech}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold"
                style={{ background: `${project.color}12`, color: project.color, border: `1px solid ${project.color}25` }}
              >
                {tech}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-3 mb-12">
            {project.path && (
              <Link
                href={`/${locale}/${project.path}/`}
                className="inline-flex px-6 py-2.5 rounded-xl text-sm font-semibold"
                style={{ background: project.color, color: '#ffffff' }}
              >
                {t.fisly.projectCta}
              </Link>
            )}
            {project.storeUrl && (
              <a
                href={project.storeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex px-6 py-2.5 rounded-xl text-sm font-semibold"
                style={{ background: '#0A2342', color: '#ffffff' }}
              >
                {t.projects.storeCta}
              </a>
            )}
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex px-6 py-2.5 rounded-xl text-sm font-semibold"
                style={{ background: project.color, color: '#ffffff' }}
              >
                {t.projects.visitSite}
              </a>
            )}
          </div>

          <h2 className="text-2xl font-bold mb-4" style={{ color: '#0A2342' }}>
            {t.projects.factsTitle}
          </h2>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 mb-10">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#64748B' }}>
                  {fact.label}
                </dt>
                <dd className="text-base" style={{ color: '#0A2342' }}>
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>

          {relatedServices.length > 0 && (
            <>
              <h2 className="text-xl font-bold mb-4" style={{ color: '#0A2342' }}>
                {t.projects.relatedServicesTitle}
              </h2>
              <ul className="flex flex-wrap gap-3 mb-10">
                {relatedServices.map((service) => (
                  <li key={service}>
                    <Link
                      href={getServiceHref(locale, service)}
                      className="inline-flex px-4 py-2 rounded-lg text-sm font-semibold"
                      style={{ background: '#ffffff', border: '1px solid #E2E8F0', color: '#1E6FD9' }}
                    >
                      {t.serviceNames[service]}
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}

          <h2 className="text-xl font-bold mb-4" style={{ color: '#0A2342' }}>
            {t.projects.otherProductsTitle}
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
            {otherProducts.map((item) => {
              const itemCopy = getProjectCopy(t, item.key);

              return (
                <li key={item.key}>
                  <Link
                    href={getProjectHref(locale, item.slug)}
                    className="block px-4 py-3 rounded-lg"
                    style={{ background: '#ffffff', border: '1px solid #E2E8F0' }}
                  >
                    <span className="block text-sm font-semibold" style={{ color: '#1E6FD9' }}>
                      {itemCopy.title}
                    </span>
                    <span className="block text-sm" style={{ color: '#475569' }}>
                      {itemCopy.tagline}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <Link href={projectsHref} className="text-sm font-semibold" style={{ color: '#1E6FD9' }}>
            ← {t.projects.backToProjects}
          </Link>
        </div>
      </section>

      <ContactCta locale={locale} />
      </main>
      <Footer />
    </div>
  );
}
