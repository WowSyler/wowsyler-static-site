import type { Metadata } from 'next';
import CarParkingView from '@/views/CarParkingView';
import { buildCarParkingMetadata, getCarParkingHref } from '@/lib/carparking';
import { PRODUCT_SCREENSHOTS } from '@/content/products';
import { PROJECTS } from '@/lib/projects';
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildSoftwareJsonLd } from '@/lib/seo';
import { getProjectCopy, getTranslations } from '@/lib/translations';
import { BASE_URL, LOCALES, getLocaleHomeHref, getProjectHref } from '@/lib/routes';

type Props = {
  params: Promise<{ locale: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;

  return buildCarParkingMetadata('app', locale === 'en' ? 'en' : 'tr');
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  const currentLocale = locale === 'en' ? 'en' : 'tr';
  const project = PROJECTS.find((item) => item.key === 'carParking');
  const t = getTranslations(currentLocale);
  const copy = getProjectCopy(t, 'carParking');
  const screenshots = PRODUCT_SCREENSHOTS.carParking ?? [];
  const jsonLd = [
    buildBreadcrumbJsonLd([
      { name: currentLocale === 'en' ? 'Home' : 'Ana Sayfa', url: `${BASE_URL}${getLocaleHomeHref(currentLocale)}` },
      { name: 'Car Parking Trainer', url: `${BASE_URL}${getCarParkingHref(currentLocale)}` },
    ]),
    buildSoftwareJsonLd({
      locale: currentLocale,
      name: copy.title,
      description: copy.desc,
      pageUrl: `${BASE_URL}${getCarParkingHref(currentLocale)}`,
      kind: 'game',
      externalUrl: project?.storeUrl,
      operatingSystem: 'iOS',
      isFree: project?.isFree,
      features: t.carparking.features.map((item) => item.title),
      screenshots: screenshots.map((shot) => shot.src[currentLocale]),
    }),
    buildFaqJsonLd(t.carparking.faq),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CarParkingView screenshots={screenshots} productHref={getProjectHref(currentLocale, 'car-parking-trainer')} />
    </>
  );
}
