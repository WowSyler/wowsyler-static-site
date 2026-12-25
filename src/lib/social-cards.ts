import { BLOG_POSTS } from '@/content/blog';
import { SERVICE_CONTENT } from '@/content/services';
import { BLOG_POST_KEYS } from './blog';
import { BRAND_DISPLAY } from './brand';
import { CARPARKING_METADATA, CARPARKING_PAGE_KEYS, getCarParkingHref } from './carparking';
import { FISLY_COLOR, FISLY_METADATA, FISLY_PAGE_KEYS, getFislyHref } from './fisly';
import { LEGAL_PAGE_CONFIG, getLegalPageHref, type LegalPageKey } from './legal';
import { NOVADERMIQ_COLOR, NOVADERMIQ_METADATA, NOVADERMIQ_PAGE_KEYS, getNovaDermIQHref } from './novadermiq';
import { PROJECTS } from './projects';
import {
  getBlogIndexHref,
  getBlogPostHref,
  getLocaleHomeHref,
  getMainPageHref,
  getProjectHref,
  getServiceHref,
} from './routes';
import { SERVICE_KEYS } from './services';
import { LOCALES, type Locale } from './site-config';
import { getProjectCopy, getTranslations } from './translations';

export type SocialCard = {
  locale: Locale;
  label: string;
  title: string;
  subtitle: string;
  color: string;
};

const BRAND_BLUE = '#1E6FD9';
const CARPARKING_COLOR = '#0D9488';

function buildLocaleCards(locale: Locale): Array<[string, SocialCard]> {
  const t = getTranslations(locale);
  const card = (label: string, title: string, subtitle: string, color = BRAND_BLUE): SocialCard => ({
    locale,
    label,
    title,
    subtitle,
    color,
  });

  return [
    [getLocaleHomeHref(locale), card(BRAND_DISPLAY[locale], t.home.heroTitleSub, t.home.heroSubtitle)],
    [getMainPageHref(locale, 'about'), card(t.nav.about, t.about.heroTitle, t.about.heroSubtitle)],
    [getMainPageHref(locale, 'services'), card(t.nav.services, t.services.heroTitle, t.services.heroSubtitle)],
    [getMainPageHref(locale, 'projects'), card(t.nav.projects, t.projects.heroTitle, t.projects.heroSubtitle)],
    [getMainPageHref(locale, 'contact'), card(t.nav.contact, t.contact.heroTitle, t.contact.heroSubtitle)],
    [getBlogIndexHref(locale), card(BRAND_DISPLAY[locale], t.blog.heading, t.blog.subtitle)],
    ...(Object.keys(LEGAL_PAGE_CONFIG) as LegalPageKey[]).map((key): [string, SocialCard] => {
      const { title, description } = LEGAL_PAGE_CONFIG[key].metadata[locale];
      return [getLegalPageHref(locale, key), card(BRAND_DISPLAY[locale], title, description)];
    }),
    ...FISLY_PAGE_KEYS.map((page): [string, SocialCard] => {
      const { title, description } = FISLY_METADATA[page][locale];
      return [getFislyHref(locale, page), card('Fisly', title, description, FISLY_COLOR)];
    }),
    ...NOVADERMIQ_PAGE_KEYS.map((page): [string, SocialCard] => {
      const { title, description } = NOVADERMIQ_METADATA[page][locale];
      return [getNovaDermIQHref(locale, page), card('NovaDermIQ', title, description, NOVADERMIQ_COLOR)];
    }),
    ...CARPARKING_PAGE_KEYS.map((page): [string, SocialCard] => {
      const { title, description } = CARPARKING_METADATA[page][locale];
      return [getCarParkingHref(locale, page), card('Car Parking Trainer', title, description, CARPARKING_COLOR)];
    }),
    ...SERVICE_KEYS.map((key): [string, SocialCard] => {
      const { h1, metaDescription } = SERVICE_CONTENT[key][locale];
      return [getServiceHref(locale, key), card(t.nav.services, h1, metaDescription)];
    }),
    ...PROJECTS.map((project): [string, SocialCard] => {
      const copy = getProjectCopy(t, project.key);
      return [
        getProjectHref(locale, project.slug),
        card(t.projects.detailBadge, copy.title, copy.tagline, project.color),
      ];
    }),
    ...BLOG_POST_KEYS.map((key): [string, SocialCard] => {
      const { title, description } = BLOG_POSTS[key][locale];
      return [getBlogPostHref(locale, key), card(t.blog.title, title, description)];
    }),
  ];
}

/** One share card per public page, keyed by its canonical path. */
export const SOCIAL_CARDS = new Map<string, SocialCard>(LOCALES.flatMap(buildLocaleCards));
