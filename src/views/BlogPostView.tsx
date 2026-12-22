import Link from 'next/link';
import ContactCta from '@/components/ContactCta';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import JsonLd from '@/components/JsonLd';
import PageHero from '@/components/PageHero';
import RelatedPosts from '@/components/RelatedPosts';
import { BLOG_POSTS, BLOG_POST_SERVICE, getRelatedPosts } from '@/content/blog';
import { BLOG_POST_META, type BlogPostKey } from '@/lib/blog';
import { BASE_URL, getBlogIndexHref, getBlogPostHref, getLocaleHomeHref, getServiceHref } from '@/lib/routes';
import { buildArticleJsonLd, buildBreadcrumbJsonLd } from '@/lib/seo';
import type { Locale } from '@/lib/site-config';
import { getTranslations } from '@/lib/translations';
import { formatBlogDate } from './BlogIndexView';

type Props = { locale: Locale; postKey: BlogPostKey };

export default function BlogPostView({ locale, postKey }: Props) {
  const t = getTranslations(locale);
  const post = BLOG_POSTS[postKey][locale];
  const meta = BLOG_POST_META[postKey];
  const pageUrl = `${BASE_URL}${getBlogPostHref(locale, postKey)}`;
  const blogHref = getBlogIndexHref(locale);
  const service = BLOG_POST_SERVICE[postKey];

  const jsonLd = [
    buildBreadcrumbJsonLd([
      { name: t.nav.home, url: `${BASE_URL}${getLocaleHomeHref(locale)}` },
      { name: t.blog.title, url: `${BASE_URL}${blogHref}` },
      { name: post.title, url: pageUrl },
    ]),
    buildArticleJsonLd({
      locale,
      headline: post.title,
      description: post.description,
      pageUrl,
      published: meta.published,
      updated: meta.updated,
    }),
  ];

  return (
    <div style={{ background: '#F8FAFC', minHeight: '100vh' }}>
      <JsonLd data={jsonLd} />
      <Header />
      <main>
      <PageHero
        badge={t.blog.badge}
        title={post.title}
        crumbs={[
          { label: t.nav.home, href: getLocaleHomeHref(locale) },
          { label: t.blog.title, href: blogHref },
          { label: post.title },
        ]}
      />

      <article className="py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <p className="text-xs font-semibold mb-6" style={{ color: '#94A3B8' }}>
            {t.blog.publishedLabel}: <time dateTime={meta.published}>{formatBlogDate(locale, meta.published)}</time>
          </p>
          <p className="text-lg leading-relaxed mb-10" style={{ color: '#334155' }}>
            {post.intro}
          </p>

          {post.sections.map((section) => (
            <section key={section.heading} className="mb-10">
              <h2 className="text-2xl font-bold mb-4" style={{ color: '#0A2342' }}>
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-base leading-relaxed mb-4" style={{ color: '#475569' }}>
                  {paragraph}
                </p>
              ))}
            </section>
          ))}

          <div className="rounded-2xl p-6 mb-10" style={{ background: '#ffffff', border: '1px solid #E2E8F0' }}>
            <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: '#94A3B8' }}>
              {t.blog.relatedServiceLabel}
            </p>
            <Link href={getServiceHref(locale, service)} className="text-lg font-bold" style={{ color: '#1E6FD9' }}>
              {t.serviceNames[service]} →
            </Link>
          </div>

          <RelatedPosts locale={locale} posts={getRelatedPosts(postKey)} />

          <Link href={blogHref} className="text-sm font-semibold" style={{ color: '#1E6FD9' }}>
            ← {t.blog.backToBlog}
          </Link>
        </div>
      </article>

      <ContactCta locale={locale} />
      </main>
      <Footer />
    </div>
  );
}
