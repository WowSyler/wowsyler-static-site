/** Cloudflare Turnstile constants for both sides; the server-side check is in `turnstile-verify.ts`. */

/** Public by design; the widget only works on wowsyler.com. Development uses Cloudflare's always-passing test key. */
export const TURNSTILE_SITE_KEY =
  process.env.NODE_ENV === 'production' ? '0x4AAAAAAHGMkOogyC22vGKj' : '1x00000000000000000000AA';

export const TURNSTILE_CONTACT_ACTION = 'contact';
