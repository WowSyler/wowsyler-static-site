import type { NextConfig } from "next";
import { BLOG_POST_META } from "./src/lib/blog";
import { SERVICE_SLUGS } from "./src/lib/services";

/**
 * Localized slug pairs ([en, tr]). A slug requested under the wrong locale
 * (e.g. `/tr/services/`) is redirected to its localized equivalent instead of 404ing.
 * Keep in sync with `MAIN_PAGE_SLUGS` and `LEGAL_PAGE_CONFIG`.
 */
const LOCALIZED_SLUG_PAIRS: Array<[string, string]> = [
  ['about', 'hakkimizda'],
  ['services', 'hizmetler'],
  ['projects', 'projeler'],
  ['contact', 'iletisim'],
  ['pdpl', 'kvkk'],
  ['privacy-policy', 'gizlilik-politikasi'],
  ['cookie-policy', 'cerez-politikasi'],
  ['legal-information', 'yasal-bilgiler'],
];

/** Old product slugs ([old, new]); products are named after their domains. */
const RENAMED_PROJECT_SLUGS: Array<[string, string]> = [
  ['appointment-platform', 'greetside'],
  ['dolap', 'closetkin'],
  ['content-automation', 'postaven'],
];

/** Detail pages requested with the other locale's section or page slug (e.g. `/en/projeler/streea/`). */
const LOCALIZED_DETAIL_REDIRECTS = [
  { source: '/en/projeler/:slug', destination: '/en/projects/:slug/', permanent: true },
  { source: '/tr/projects/:slug', destination: '/tr/projeler/:slug/', permanent: true },
  ...Object.values(SERVICE_SLUGS).flatMap(({ en, tr }) => [
    { source: `/en/:section(services|hizmetler)/${tr}`, destination: `/en/services/${en}/`, permanent: true },
    { source: `/en/hizmetler/${en}`, destination: `/en/services/${en}/`, permanent: true },
    { source: `/tr/:section(services|hizmetler)/${en}`, destination: `/tr/hizmetler/${tr}/`, permanent: true },
    { source: `/tr/services/${tr}`, destination: `/tr/hizmetler/${tr}/`, permanent: true },
  ]),
  ...Object.values(BLOG_POST_META).flatMap(({ slugs: { en, tr } }) => [
    { source: `/en/blog/${tr}`, destination: `/en/blog/${en}/`, permanent: true },
    { source: `/tr/blog/${en}`, destination: `/tr/blog/${tr}/`, permanent: true },
  ]),
];

const SECURITY_HEADERS = [
  { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

const nextConfig: NextConfig = {
  output: 'standalone',
  trailingSlash: true,
  images: { unoptimized: true },
  // Several root layouts: `src/app/global-not-found.tsx` supplies the 404 document.
  experimental: { globalNotFound: true },
  async redirects() {
    return [
      ...LOCALIZED_SLUG_PAIRS.flatMap(([en, tr]) => [
        { source: `/tr/${en}`, destination: `/tr/${tr}/`, permanent: true },
        { source: `/en/${tr}`, destination: `/en/${en}/`, permanent: true },
      ]),
      ...LOCALIZED_DETAIL_REDIRECTS,
      ...RENAMED_PROJECT_SLUGS.flatMap(([from, to]) => [
        { source: `/tr/projeler/${from}`, destination: `/tr/projeler/${to}/`, permanent: true },
        { source: `/en/projects/${from}`, destination: `/en/projects/${to}/`, permanent: true },
      ]),
    ];
  },
  async headers() {
    return [
      { source: '/:path*', headers: SECURITY_HEADERS },
      // Fisly invite links carry a secret token in the path; never leak it via the Referer header.
      { source: '/fisly/i/:path*', headers: [{ key: 'Referrer-Policy', value: 'no-referrer' }] },
    ];
  },
};

export default nextConfig;
