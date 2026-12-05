import type { NextConfig } from "next";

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
  async redirects() {
    return LOCALIZED_SLUG_PAIRS.flatMap(([en, tr]) => [
      { source: `/tr/${en}`, destination: `/tr/${tr}/`, permanent: true },
      { source: `/en/${tr}`, destination: `/en/${en}/`, permanent: true },
    ]);
  },
  async headers() {
    return [{ source: '/:path*', headers: SECURITY_HEADERS }];
  },
};

export default nextConfig;
