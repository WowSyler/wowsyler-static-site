import { buildConsentDefaultsScript } from '@/lib/analytics-privacy';

/**
 * Google Consent Mode v2 defaults (everything denied). gtag.js itself is only loaded by `CookieConsent`
 * after the visitor accepts analytics.
 */
export default function GoogleTag() {
  return <script id="google-consent-defaults" dangerouslySetInnerHTML={{ __html: buildConsentDefaultsScript() }} />;
}
