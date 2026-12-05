/**
 * Privacy rules for Google Analytics (GA4).
 *
 * This module is intentionally dependency-free (no path aliases, erasable-only TypeScript) so it can be unit
 * tested with `node --test` without a bundler. See `tests/analytics-privacy.test.mjs`.
 */

export const GOOGLE_TAG_ID = 'G-CYFH9YX9KR';

/** First-party GA4 cookie names set by gtag.js for this property (`_ga` and `_ga_<container id>`). */
export const GA_COOKIE_NAMES = ['_ga', `_ga_${GOOGLE_TAG_ID.replace(/^G-/, '')}`];

/**
 * Path prefixes on which Google Analytics must never run.
 * - `/fisly/i/` carries a Fisly invitation token in the path.
 * - `/admin` is reserved for operator-only back-office pages (none exist today; disallowed in robots.txt too).
 */
export const ANALYTICS_EXCLUDED_PATH_PREFIXES = ['/fisly/i/', '/admin'];

export const REDACTED_SEGMENT = ':redacted';

export const CONSENT_STORAGE_KEY = 'wowsyler-cookie-consent';
export const CONSENT_RECORD_VERSION = 1;
export const OPEN_COOKIE_SETTINGS_EVENT = 'wowsyler:open-cookie-settings';

export type AnalyticsConsent = 'granted' | 'denied';

export function isAnalyticsExcludedPath(pathname: string): boolean {
  const path = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return ANALYTICS_EXCLUDED_PATH_PREFIXES.some((prefix) => {
    const bare = prefix.replace(/\/$/, '');
    return path === bare || path.startsWith(`${bare}/`);
  });
}

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const HEX_PATTERN = /^[0-9a-f]{16,}$/i;
const NUMERIC_ID_PATTERN = /^\d{6,}$/;
/** Readable slug: lowercase words joined by `-` or `.`, no single word longer than 15 characters. */
const SLUG_PATTERN = /^[a-z0-9]{1,15}(?:[.-][a-z0-9]{1,15})*$/;

function safeDecode(segment: string): string {
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
}

/** Whether a single path segment looks like a secret or an opaque identifier rather than a readable slug. */
export function isSecretLikeSegment(rawSegment: string): boolean {
  const segment = safeDecode(rawSegment);
  if (!segment) return false;
  if (segment.includes('@')) return true;
  if (UUID_PATTERN.test(segment) || HEX_PATTERN.test(segment) || NUMERIC_ID_PATTERN.test(segment)) return true;
  if (segment.length >= 8 && /[A-Z]/.test(segment) && /\d/.test(segment)) return true;
  if (segment.length >= 16 && !SLUG_PATTERN.test(segment)) return true;
  return false;
}

/** Redacts secret-like segments, and every segment after an excluded prefix (e.g. the invite token). */
export function redactPath(pathname: string): string {
  const excludedPrefix = ANALYTICS_EXCLUDED_PATH_PREFIXES.find((prefix) => {
    const bare = prefix.replace(/\/$/, '');
    return pathname.startsWith(`${bare}/`);
  });

  const segments = pathname.split('/');
  const protectedCount = excludedPrefix ? excludedPrefix.replace(/\/$/, '').split('/').length : 0;

  return segments
    .map((segment, index) => {
      if (!segment) return segment;
      if (excludedPrefix && index >= protectedCount) return REDACTED_SEGMENT;
      return isSecretLikeSegment(segment) ? REDACTED_SEGMENT : segment;
    })
    .join('/');
}

/** Origin + redacted path; query string and fragment are always dropped. Returns '' for unparsable input. */
export function sanitizePageLocation(href: string): string {
  try {
    const url = new URL(href);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return '';
    return `${url.origin}${redactPath(url.pathname)}`;
  } catch {
    return '';
  }
}

/**
 * Same-origin referrers are sanitized like page locations; cross-origin referrers are reduced to their origin.
 */
export function sanitizeReferrer(referrer: string, currentOrigin: string): string {
  if (!referrer) return '';
  try {
    const url = new URL(referrer);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return '';
    if (url.origin === currentOrigin) return sanitizePageLocation(referrer);
    return `${url.origin}/`;
  } catch {
    return '';
  }
}

/** Parses the stored consent record. Anything unknown or malformed counts as "no choice yet". */
export function parseConsentRecord(raw: string | null | undefined): AnalyticsConsent | null {
  if (!raw) return null;
  try {
    const record: unknown = JSON.parse(raw);
    if (typeof record !== 'object' || record === null) return null;
    const { v, analytics } = record as { v?: unknown; analytics?: unknown };
    if (v !== CONSENT_RECORD_VERSION) return null;
    return analytics === 'granted' || analytics === 'denied' ? analytics : null;
  } catch {
    return null;
  }
}

export function serializeConsentRecord(analytics: AnalyticsConsent, now: Date = new Date()): string {
  return JSON.stringify({ v: CONSENT_RECORD_VERSION, analytics, updatedAt: now.toISOString() });
}

/** Consent Mode v2 defaults: every storage type denied until the visitor makes a choice. */
export const CONSENT_DEFAULTS = {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'denied',
  functionality_storage: 'denied',
  personalization_storage: 'denied',
  security_storage: 'denied',
} as const;

/** What an "Accept analytics" choice grants: analytics storage only; advertising signals stay denied. */
export const CONSENT_ANALYTICS_GRANTED = {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'granted',
} as const;

export const CONSENT_ANALYTICS_DENIED = {
  ...CONSENT_ANALYTICS_GRANTED,
  analytics_storage: 'denied',
} as const;

/**
 * Inline bootstrap rendered before anything else: defines `dataLayer` and queues the denied defaults.
 * gtag.js only processes `arguments` objects, so a local `gtag` is used; `window.gtag` is NOT exposed here,
 * so no event can be queued before the visitor accepts analytics.
 */
export function buildConsentDefaultsScript(): string {
  return [
    '(function(){window.dataLayer=window.dataLayer||[];',
    'function gtag(){window.dataLayer.push(arguments);}',
    `gtag('consent','default',${JSON.stringify(CONSENT_DEFAULTS)});})();`,
  ].join('');
}
