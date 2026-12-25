import Link from 'next/link';
import ContactCta from '@/components/ContactCta';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import JsonLd from '@/components/JsonLd';
import PageHero from '@/components/PageHero';
import { BLOG_POSTS } from '@/content/blog';
import { BLOG_POST_KEYS, BLOG_POST_META } from '@/lib/blog';
import { BASE_URL, getBlogIndexHref, getBlogPostHref, getLocaleHomeHref } from '@/lib/routes';
import { buildBreadcrumbJsonLd, buildItemListJsonLd } from '@/lib/seo';
import type { Locale } from '@/lib/site-config';
import { getTranslations } from '@/lib/translations';

export function formatBlogDate(locale: Locale, isoDate: string) {
  return new Intl.DateTimeFormat(locale === 'en' ? 'en-US' : 'tr-TR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${isoDate}T00:00:00Z`));
}

export default function BlogIndexView({ locale }: { locale: Locale }) {
  const t = getTranslations(locale);
  const posts = BLOG_POST_KEYS.map((key) => ({
    key,
    href: getBlogPostHref(locale, key),
    published: BLOG_POST_META[key].published,
    ...BLOG_POSTS[key][locale],
  }));

  const jsonLd = [
    buildBreadcrumbJsonLd([
      { name: t.nav.home, url: `${BASE_URL}${getLocaleHomeHref(locale)}` },
      { name: t.blog.title, url: `${BASE_URL}${getBlogIndexHref(locale)}` },
    ]),
    buildItemListJsonLd(posts.map((post) => ({ name: post.title, url: `${BASE_URL}${post.href}` }))),
  ];

  return (
    <div style={{ background: '#F8FAFC', minHeight: '100vh' }}>
      <JsonLd data={jsonLd} />
      <Header />
      <main>
      <PageHero badge={t.blog.badge} title={t.blog.heading} subtitle={t.blog.subtitle} />

      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto space-y-6">
          {posts.map((post) => (
            <article
              key={post.key}
              className="rounded-2xl p-8"
              style={{ background: '#ffffff', border: '1px solid #E2E8F0' }}
            >
              <time dateTime={post.published} className="text-xs font-semibold" style={{ color: '#94A3B8' }}>
                {formatBlogDate(locale, post.published)}
              </time>
              <h2 className="text-2xl font-bold mt-2 mb-3" style={{ color: '#0A2342' }}>
                <Link href={post.href}>{post.title}</Link>
              </h2>
              <p className="text-sm leading-relaxed mb-4" style={{ color: '#475569' }}>
                {post.description}
              </p>
              <Link href={post.href} className="text-sm font-semibold" style={{ color: '#1E6FD9' }}>
                {t.blog.readMore} →
              </Link>
            </article>
          ))}
        </div>
      </section>

      <ContactCta locale={locale} />
      </main>
      <Footer />
    </div>
  );
}
