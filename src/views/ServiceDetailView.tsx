import Link from 'next/link';
import ContactCta from '@/components/ContactCta';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import JsonLd from '@/components/JsonLd';
import PageHero from '@/components/PageHero';
import RelatedPosts from '@/components/RelatedPosts';
import { getPostsForService } from '@/content/blog';
import { SERVICE_CONTENT, SERVICE_PROCESS } from '@/content/services';
import { PROJECTS } from '@/lib/projects';
import { BASE_URL, getLocaleHomeHref, getMainPageHref, getProjectHref, getServiceHref } from '@/lib/routes';
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildServiceJsonLd } from '@/lib/seo';
import { SERVICE_COLORS, SERVICE_KEYS, SERVICE_PROJECTS, type ServiceKey } from '@/lib/services';
import type { Locale } from '@/lib/site-config';
import { getProjectCopy, getTranslations } from '@/lib/translations';

type Props = { locale: Locale; serviceKey: ServiceKey };

export default function ServiceDetailView({ locale, serviceKey }: Props) {
  const t = getTranslations(locale);
  const content = SERVICE_CONTENT[serviceKey][locale];
  const color = SERVICE_COLORS[serviceKey];
  const pageUrl = `${BASE_URL}${getServiceHref(locale, serviceKey)}`;
  const servicesHref = getMainPageHref(locale, 'services');

  const proof = SERVICE_PROJECTS[serviceKey].flatMap((key) => {
    const project = PROJECTS.find((item) => item.key === key);
    return project ? [{ ...project, ...getProjectCopy(t, key) }] : [];
  });

  const jsonLd = [
    buildBreadcrumbJsonLd([
      { name: t.nav.home, url: `${BASE_URL}${getLocaleHomeHref(locale)}` },
      { name: t.nav.services, url: `${BASE_URL}${servicesHref}` },
      { name: content.h1, url: pageUrl },
    ]),
    buildServiceJsonLd({ locale, name: content.h1, description: content.metaDescription, pageUrl }),
    buildFaqJsonLd(content.faq),
  ];

  return (
    <div style={{ background: '#F8FAFC', minHeight: '100vh' }}>
      <JsonLd data={jsonLd} />
      <Header />
      <main>
      <PageHero
        badge={t.serviceDetail.badge}
        title={content.h1}
        subtitle={content.lead}
        crumbs={[
          { label: t.nav.home, href: getLocaleHomeHref(locale) },
          { label: t.nav.services, href: servicesHref },
          { label: content.h1 },
        ]}
      />

      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto space-y-5">
          {content.body.map((paragraph) => (
            <p key={paragraph} className="text-base leading-relaxed" style={{ color: '#475569' }}>
              {paragraph}
            </p>
          ))}
          {content.sections.map((section) => (
            <div key={section.heading} className="pt-6 space-y-4">
              <h2 className="text-2xl font-bold" style={{ color: '#0A2342' }}>
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-base leading-relaxed" style={{ color: '#475569' }}>
                  {paragraph}
                </p>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 px-4" style={{ background: '#ffffff' }}>
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center" style={{ color: '#0A2342' }}>
            {t.serviceDetail.deliverablesTitle}
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {content.deliverables.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 rounded-xl p-4 text-sm font-medium"
                style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', color: '#334155' }}
              >
                <span
                  className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: `${color}18`, color }}
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center" style={{ color: '#0A2342' }}>
            {t.serviceDetail.processTitle}
          </h2>
          <ol className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SERVICE_PROCESS[locale].map((step, index) => (
              <li
                key={step.title}
                className="rounded-2xl p-6"
                style={{ background: '#ffffff', border: '1px solid #E2E8F0' }}
              >
                <span className="text-xs font-bold" style={{ color }}>
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="text-lg font-bold mt-1 mb-2" style={{ color: '#0A2342' }}>
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: '#64748B' }}>
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-16 px-4" style={{ background: '#ffffff' }}>
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-3 text-center" style={{ color: '#0A2342' }}>
            {t.serviceDetail.proofTitle}
          </h2>
          <p className="text-center mb-10" style={{ color: '#64748B' }}>
            {t.serviceDetail.proofSubtitle}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {proof.map((project) => (
              <Link
                key={project.key}
                href={getProjectHref(locale, project.slug)}
                className="block rounded-2xl p-6 transition-all hover:-translate-y-1"
                style={{ background: '#F8FAFC', border: '1px solid #E2E8F0' }}
              >
                <div className="h-1 w-10 rounded-full mb-4" style={{ background: project.color }} />
                <h3 className="font-bold text-base mb-2" style={{ color: '#0A2342' }}>
                  {project.title}
                </h3>
                <p className="text-sm leading-relaxed mb-4" style={{ color: '#64748B' }}>
                  {project.desc}
                </p>
                <span className="text-sm font-semibold" style={{ color: project.color }}>
                  {t.projects.detailsCta} →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center" style={{ color: '#0A2342' }}>
            {t.serviceDetail.faqTitle}
          </h2>
          <div className="space-y-4">
            {content.faq.map((item) => (
              <div
                key={item.q}
                className="rounded-2xl p-6"
                style={{ background: '#ffffff', border: '1px solid #E2E8F0' }}
              >
                <h3 className="font-bold text-base mb-2" style={{ color: '#0A2342' }}>
                  {item.q}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: '#475569' }}>
                  {item.a}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14">
            <RelatedPosts locale={locale} posts={getPostsForService(serviceKey)} />
          </div>

          <h2 className="text-xl font-bold mb-4" style={{ color: '#0A2342' }}>
            {t.serviceDetail.otherTitle}
          </h2>
          <ul className="flex flex-wrap gap-3">
            {SERVICE_KEYS.filter((key) => key !== serviceKey).map((key) => (
              <li key={key}>
                <Link
                  href={getServiceHref(locale, key)}
                  className="inline-flex px-4 py-2 rounded-lg text-sm font-semibold"
                  style={{ background: '#ffffff', border: '1px solid #E2E8F0', color: '#1E6FD9' }}
                >
                  {t.serviceNames[key]}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactCta locale={locale} />
      </main>
      <Footer />
    </div>
  );
}
