// Run with `npm test` (Node's built-in test runner; Node >= 22.18 strips TypeScript types natively).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  CONSENT_STORAGE_KEY,
  GA_COOKIE_NAMES,
  REDACTED_SEGMENT,
  buildConsentDefaultsScript,
  isAnalyticsExcludedPath,
  isSecretLikeSegment,
  parseConsentRecord,
  redactPath,
  sanitizePageLocation,
  sanitizeReferrer,
  serializeConsentRecord,
} from '../src/lib/analytics-privacy.ts';

const ORIGIN = 'https://wowsyler.com';
const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');

test('page_location drops query string and fragment', () => {
  assert.equal(
    sanitizePageLocation(`${ORIGIN}/en/contact/?email=a%40b.com&token=abc#section`),
    `${ORIGIN}/en/contact/`,
  );
  assert.equal(sanitizePageLocation(`${ORIGIN}/en/?utm_source=x`), `${ORIGIN}/en/`);
  assert.equal(sanitizePageLocation('not a url'), '');
  assert.equal(sanitizePageLocation('javascript:alert(1)'), '');
});

test('Fisly invite token in the path is always redacted', () => {
  for (const token of ['abcdefgh', 'aB3dE5gH7jK9', 'x'.repeat(200), 'lower-case-words']) {
    assert.equal(sanitizePageLocation(`${ORIGIN}/fisly/i/${token}/?a=1`), `${ORIGIN}/fisly/i/${REDACTED_SEGMENT}/`);
  }
});

test('secret-like segments are redacted anywhere in the path', () => {
  assert.equal(redactPath('/share/3f2b8c9e-1a2b-4c3d-9e8f-0a1b2c3d4e5f/'), `/share/${REDACTED_SEGMENT}/`);
  assert.equal(redactPath('/verify/user%40example.com/'), `/verify/${REDACTED_SEGMENT}/`);
  assert.equal(redactPath('/reset/9f86d081884c7d659a2feaa0c55ad015/'), `/reset/${REDACTED_SEGMENT}/`);
  assert.equal(redactPath('/orders/12345678/'), `/orders/${REDACTED_SEGMENT}/`);
  assert.equal(redactPath('/magic/Zx9Kq2Lm8Np4/'), `/magic/${REDACTED_SEGMENT}/`);
  assert.equal(redactPath('/cb/k3j4h5g6f7d8s9a0q1w2/'), `/cb/${REDACTED_SEGMENT}/`);
  assert.equal(isSecretLikeSegment('opengraph-image.png'), false);
  assert.equal(isSecretLikeSegment('2026'), false);
});

test('every real sitemap path is left unchanged (no over-redaction of slugs)', () => {
  const paths = read('./fixtures/sitemap-paths.txt').split('\n').filter(Boolean);
  assert.ok(paths.length > 50, 'fixture should contain the production sitemap paths');
  for (const path of paths) {
    assert.equal(redactPath(path), path, `slug was redacted: ${path}`);
    assert.equal(isAnalyticsExcludedPath(path), false, `public page excluded from analytics: ${path}`);
  }
});

test('page_referrer: same-origin sanitized, cross-origin reduced to origin', () => {
  assert.equal(sanitizeReferrer(`${ORIGIN}/fisly/i/aB3dE5gH7jK9/`, ORIGIN), `${ORIGIN}/fisly/i/${REDACTED_SEGMENT}/`);
  assert.equal(sanitizeReferrer(`${ORIGIN}/en/blog/?q=secret#x`, ORIGIN), `${ORIGIN}/en/blog/`);
  assert.equal(sanitizeReferrer('https://mail.example.com/inbox/123?token=abc', ORIGIN), 'https://mail.example.com/');
  assert.equal(sanitizeReferrer('', ORIGIN), '');
  assert.equal(sanitizeReferrer('android-app://com.example', ORIGIN), '');
});

test('analytics is excluded on token and operator paths only', () => {
  assert.equal(isAnalyticsExcludedPath('/fisly/i/abcdefgh/'), true);
  assert.equal(isAnalyticsExcludedPath('/fisly/i'), true);
  assert.equal(isAnalyticsExcludedPath('/admin'), true);
  assert.equal(isAnalyticsExcludedPath('/admin/settings/'), true);
  assert.equal(isAnalyticsExcludedPath('/administrator/'), false);
  assert.equal(isAnalyticsExcludedPath('/en/fisly/'), false);
  assert.equal(isAnalyticsExcludedPath('/en/'), false);
});

test('consent record: only a valid stored choice counts', () => {
  assert.equal(parseConsentRecord(null), null);
  assert.equal(parseConsentRecord(''), null);
  assert.equal(parseConsentRecord('granted'), null);
  assert.equal(parseConsentRecord('{"v":1,"analytics":"yes"}'), null);
  assert.equal(parseConsentRecord('{"v":2,"analytics":"granted"}'), null);
  assert.equal(parseConsentRecord(serializeConsentRecord('granted')), 'granted');
  assert.equal(parseConsentRecord(serializeConsentRecord('denied')), 'denied');
  assert.equal(CONSENT_STORAGE_KEY, 'wowsyler-cookie-consent');
});

test('Consent Mode v2 defaults deny everything and do not expose window.gtag', () => {
  const script = buildConsentDefaultsScript();
  const dataLayer = [];
  new Function('window', script)({ dataLayer });
  assert.equal(dataLayer.length, 1);
  const [command, type, params] = Array.from(dataLayer[0]);
  assert.equal(command, 'consent');
  assert.equal(type, 'default');
  for (const key of ['ad_storage', 'ad_user_data', 'ad_personalization', 'analytics_storage']) {
    assert.equal(params[key], 'denied', key);
  }
  assert.ok(Object.values(params).every((value) => value === 'denied'));
  assert.doesNotMatch(script, /window\.gtag\s*=/);
  assert.doesNotMatch(script, /googletagmanager/);
});

test('GA cookie names match the measurement id', () => {
  assert.deepEqual(GA_COOKIE_NAMES, ['_ga', '_ga_CYFH9YX9KR']);
});

test('wiring: GA is consent-gated and absent from the invite/redirect layout', () => {
  const redirectsLayout = read('../src/app/(redirects)/layout.tsx');
  assert.doesNotMatch(redirectsLayout, /GoogleTag|CookieConsent|googletagmanager/);

  const consent = read('../src/components/CookieConsent.tsx');
  assert.match(consent, /sanitizePageLocation\(window\.location\.href\)/);
  assert.doesNotMatch(consent, /page_location:\s*window\.location\.href/);

  const googleTag = read('../src/components/GoogleTag.tsx');
  assert.doesNotMatch(googleTag, /googletagmanager/, 'gtag.js must only be loaded after consent');

  const invitePage = read('../src/app/(redirects)/fisly/i/[token]/page.tsx');
  assert.match(invitePage, /referrer: 'no-referrer'/);
});
