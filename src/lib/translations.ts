import en from '@/translations/en.json';
import tr from '@/translations/tr.json';
import type { ProjectKey } from './projects';
import type { Locale } from './site-config';

export type Translations = typeof en;

/** Server-side access to the translation files (client components use `useLanguage`). */
export function getTranslations(locale: Locale): Translations {
  return locale === 'en' ? en : tr;
}

/** Project copy is stored as flat `<key>Title` / `<key>Tagline` / `<key>Desc` / `<key>Long` entries. */
export function getProjectCopy(t: Translations, key: ProjectKey) {
  const entries = t.projects as unknown as Record<string, string>;

  return {
    title: entries[`${key}Title`],
    tagline: entries[`${key}Tagline`],
    desc: entries[`${key}Desc`],
    long: entries[`${key}Long`],
  };
}
