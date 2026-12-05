import type { ProjectKey } from './projects';
import type { Locale } from './site-config';

/**
 * Service landing pages. Only slugs and wiring live here so client components
 * (header, footer) can link to them without bundling the page copy, which
 * lives in `src/content/services.ts`.
 */
export const SERVICE_KEYS = ['turnkey', 'web', 'mobile', 'ai', 'game', 'maintenance'] as const;

export type ServiceKey = (typeof SERVICE_KEYS)[number];

export const SERVICE_SLUGS: Record<ServiceKey, Record<Locale, string>> = {
  turnkey: { en: 'turnkey-software-development', tr: 'anahtar-teslim-yazilim-gelistirme' },
  web: { en: 'web-application-development', tr: 'web-uygulama-gelistirme' },
  mobile: { en: 'mobile-app-development', tr: 'mobil-uygulama-gelistirme' },
  ai: { en: 'ai-agents-and-automation', tr: 'yapay-zeka-ve-otomasyon' },
  game: { en: 'game-development', tr: 'oyun-gelistirme' },
  maintenance: { en: 'software-maintenance-and-support', tr: 'yazilim-bakim-ve-destek' },
};

export const SERVICE_COLORS: Record<ServiceKey, string> = {
  turnkey: '#0A2342',
  web: '#1E6FD9',
  mobile: '#7C3AED',
  ai: '#D97706',
  game: '#059669',
  maintenance: '#0891B2',
};

/** Products that demonstrate each service; shown as proof on the service page. */
export const SERVICE_PROJECTS: Record<ServiceKey, ProjectKey[]> = {
  turnkey: ['textManipulator', 'streea', 'randevu'],
  web: ['textManipulator', 'inspectRelease', 'designSystem'],
  mobile: ['giderGelir', 'glowScan', 'dolap'],
  ai: ['contentAutomation', 'giderGelir', 'glowScan'],
  game: ['carParking', 'chassis'],
  maintenance: ['textManipulator', 'gozcu', 'streea'],
};

export function getServiceKeyBySlug(slug: string): ServiceKey | undefined {
  return SERVICE_KEYS.find((key) => SERVICE_SLUGS[key].en === slug || SERVICE_SLUGS[key].tr === slug);
}

export function getServicesForProject(project: ProjectKey): ServiceKey[] {
  return SERVICE_KEYS.filter((key) => SERVICE_PROJECTS[key].includes(project));
}
