import type { Metadata } from 'next';
import { BRAND_DISPLAY } from './brand';
import { buildPageMetadata } from './seo';
import type { Locale } from './site-config';

/** Car Parking Trainer mobile game pages. Slugs are identical in both locales so store links stay stable. */
export const CARPARKING_SUPPORT_EMAIL = 'info@wowsyler.com';
export const CARPARKING_PROVIDER = 'WowSyler Yazılım ve Teknoloji, İstanbul, Türkiye';
export const CARPARKING_COLOR = '#0D9488';
export const CARPARKING_APP_STORE_URL = 'https://apps.apple.com/app/id6838862696';

/** One optional one-time purchase under Apple's standard EULA and no subscription, so there is no terms page: only the product page and the privacy policy. */
export type CarParkingPageKey = 'app' | 'privacy';
export type CarParkingLegalKey = Exclude<CarParkingPageKey, 'app'>;

const CARPARKING_PATHS: Record<CarParkingPageKey, string> = {
  app: 'carparking',
  privacy: 'carparking/privacy',
};

export const CARPARKING_PAGE_KEYS = Object.keys(CARPARKING_PATHS) as CarParkingPageKey[];

export function getCarParkingHref(locale: Locale, page: CarParkingPageKey = 'app') {
  return `/${locale}/${CARPARKING_PATHS[page]}/`;
}

export const CARPARKING_METADATA: Record<CarParkingPageKey, Record<Locale, { title: string; description: string; keywords: string[] }>> = {
  app: {
    en: {
      title: 'Car Parking Trainer: Learn Real Parking Techniques',
      description:
        'Free parking trainer game for iPhone and iPad: practise bay, angled and parallel parking across 50 levels with 4 vehicles. No ads, no account.',
      keywords: ['Car Parking Trainer', 'parking training game', 'parallel parking practice', 'parking simulator', 'Car Parking Trainer support'],
    },
    tr: {
      title: 'Car Parking Trainer: Gerçek Park Tekniklerini Öğrenin',
      description:
        'iPhone ve iPad için ücretsiz park etme oyunu: dikey, açılı ve paralel parkı 50 seviyede 4 araçla çalışın. Reklam ve hesap yok.',
      keywords: ['Car Parking Trainer', 'park etme eğitimi oyunu', 'paralel park çalışması', 'park simülasyonu', 'Car Parking Trainer destek'],
    },
  },
  privacy: {
    en: {
      title: 'Car Parking Trainer Privacy Policy',
      description: 'We collect no data in Car Parking Trainer: no analytics, no tracking and no ads. Game Center is optional and handled by Apple.',
      keywords: ['Car Parking Trainer privacy policy', 'parking game privacy', 'no data collection game'],
    },
    tr: {
      title: 'Car Parking Trainer Gizlilik Politikası',
      description: 'Car Parking Trainer üzerinden veri toplamayız: analitik, takip ve reklam yoktur. Game Center isteğe bağlıdır ve Apple tarafından yürütülür.',
      keywords: ['Car Parking Trainer gizlilik politikası', 'park oyunu gizlilik', 'veri toplamayan oyun'],
    },
  },
};

export function buildCarParkingMetadata(page: CarParkingPageKey, locale: Locale): Metadata {
  const meta = CARPARKING_METADATA[page][locale];

  return buildPageMetadata({
    locale,
    title: `${meta.title} | ${BRAND_DISPLAY[locale]}`,
    description: meta.description,
    alternates: { en: getCarParkingHref('en', page), tr: getCarParkingHref('tr', page) },
    keywords: meta.keywords,
  });
}
