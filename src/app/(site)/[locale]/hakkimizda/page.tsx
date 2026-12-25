import type { Metadata } from 'next';
import AboutView from '@/views/AboutView';
import { BRAND_DISPLAY } from '@/lib/brand';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { BASE_URL, getLocaleHomeHref } from '@/lib/routes';

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ locale: 'tr' }];
}

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    locale: 'tr',
    title: `Hakkımızda: Yazılım Şirketi ve Ürün Stüdyosu | ${BRAND_DISPLAY.tr}`,
    description:
      'WowSyler, kendi web, mobil ve oyun ürünlerini geliştiren ve aynı ekiple anahtar teslim projeler yapan bir yazılım şirketi. Hikayemiz ve değerlerimiz.',
    alternates: {
      en: '/en/about/',
      tr: '/tr/hakkimizda/',
    },
    keywords: [
      'WowSyler hakkında',
      'yazılım şirketi',
      'ürün mühendisliği ekibi',
      'kurumsal yazılım partneri',
      'mühendislik kültürü',
    ],
  });
}

export default function HakkimizdaPage() {
  const jsonLd = buildBreadcrumbJsonLd([
    { name: 'Ana Sayfa', url: `${BASE_URL}${getLocaleHomeHref('tr')}` },
    { name: 'Hakkımızda', url: `${BASE_URL}/tr/hakkimizda/` },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <AboutView />
    </>
  );
}
