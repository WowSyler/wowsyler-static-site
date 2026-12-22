import Link from 'next/link';
import { BLOG_POSTS } from '@/content/blog';
import type { BlogPostKey } from '@/lib/blog';
import { getBlogPostHref } from '@/lib/routes';
import type { Locale } from '@/lib/site-config';
import { getTranslations } from '@/lib/translations';

type Props = { locale: Locale; posts: BlogPostKey[] };

export default function RelatedPosts({ locale, posts }: Props) {
  if (posts.length === 0) {
    return null;
  }

  return (
    <section className="mb-10">
      <h2 className="text-xl font-bold mb-4" style={{ color: '#0A2342' }}>
        {getTranslations(locale).blog.relatedPostsTitle}
      </h2>
      <ul className="space-y-3">
        {posts.map((key) => (
          <li key={key}>
            <Link
              href={getBlogPostHref(locale, key)}
              className="block px-4 py-3 rounded-lg"
              style={{ background: '#ffffff', border: '1px solid #E2E8F0' }}
            >
              <span className="block text-sm font-semibold" style={{ color: '#1E6FD9' }}>
                {BLOG_POSTS[key][locale].title}
              </span>
              <span className="block text-sm" style={{ color: '#475569' }}>
                {BLOG_POSTS[key][locale].description}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
