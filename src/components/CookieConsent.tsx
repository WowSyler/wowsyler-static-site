'use client';

import { useCallback, useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import { getLegalPageHref } from '@/lib/legal';
import {
  CONSENT_ANALYTICS_DENIED,
  CONSENT_ANALYTICS_GRANTED,
  CONSENT_STORAGE_KEY,
  GA_COOKIE_NAMES,
  GOOGLE_TAG_ID,
  OPEN_COOKIE_SETTINGS_EVENT,
  isAnalyticsExcludedPath,
  parseConsentRecord,
  sanitizePageLocation,
  sanitizeReferrer,
  serializeConsentRecord,
  type AnalyticsConsent,
} from '@/lib/analytics-privacy';

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const GA_DISABLE_KEY = `ga-disable-${GOOGLE_TAG_ID}`;
const GA_SCRIPT_ID = 'google-tag-js';

/** Pushes a gtag command. gtag.js only processes `arguments` objects, hence no rest parameter. */
function gtag(...args: unknown[]): void;
function gtag() {
  window.dataLayer = window.dataLayer || [];
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
}

function setGaDisabled(disabled: boolean) {
  (window as unknown as Record<string, unknown>)[GA_DISABLE_KEY] = disabled;
}

function readStoredConsent(): AnalyticsConsent | null {
  try {
    return parseConsentRecord(window.localStorage.getItem(CONSENT_STORAGE_KEY));
  } catch {
    return null;
  }
}

function storeConsent(choice: AnalyticsConsent) {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, serializeConsentRecord(choice));
  } catch {
    // Storage unavailable (private mode, blocked site data): the choice applies to this page view only.
  }
}

function deleteGaCookies() {
  const labels = window.location.hostname.split('.');
  const domains = new Set<string>(['', window.location.hostname, `.${window.location.hostname}`]);
  if (labels.length > 2) domains.add(`.${labels.slice(-2).join('.')}`);

  for (const name of GA_COOKIE_NAMES) {
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ''}`;
    }
  }
}

function enableGoogleAnalytics() {
  setGaDisabled(false);
  gtag('consent', 'update', CONSENT_ANALYTICS_GRANTED);

  if (!document.getElementById(GA_SCRIPT_ID)) {
    gtag('js', new Date());
    gtag('config', GOOGLE_TAG_ID, {
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_location: sanitizePageLocation(window.location.href),
      page_referrer: sanitizeReferrer(document.referrer, window.location.origin),
    });

    const script = document.createElement('script');
    script.id = GA_SCRIPT_ID;
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GOOGLE_TAG_ID}`;
    document.head.appendChild(script);
  }

  window.gtag = gtag;
}

function disableGoogleAnalytics() {
  window.gtag = undefined;
  if (document.getElementById(GA_SCRIPT_ID)) {
    gtag('consent', 'update', CONSENT_ANALYTICS_DENIED);
    setGaDisabled(true);
  }
  deleteGaCookies();
}

/**
 * Cookie consent banner. Google Analytics is loaded only after "Accept"; nothing is granted without a choice.
 * The footer "Cookie settings" button reopens it via `OPEN_COOKIE_SETTINGS_EVENT`.
 */
export default function CookieConsent() {
  const { t, locale } = useLanguage();
  const pathname = usePathname();
  const [consent, setConsent] = useState<AnalyticsConsent | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const previousLocationRef = useRef<string | null>(null);
  const titleId = useId();
  const descriptionId = useId();
  const analyticsAllowed = consent === 'granted' && !isAnalyticsExcludedPath(pathname ?? '/');

  useEffect(() => {
    const stored = readStoredConsent();
    // Reading localStorage must happen after hydration; this is a one-time sync from external storage.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setConsent(stored);
    if (stored === null) setIsOpen(true);

    const open = () => {
      returnFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setIsOpen(true);
    };
    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, open);
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, open);
  }, []);

  useEffect(() => {
    if (analyticsAllowed) enableGoogleAnalytics();
  }, [analyticsAllowed]);

  useEffect(() => {
    if (!analyticsAllowed || !pathname) return;

    const pageLocation = sanitizePageLocation(window.location.href);
    const pageReferrer =
      previousLocationRef.current ?? sanitizeReferrer(document.referrer, window.location.origin);
    previousLocationRef.current = pageLocation;

    const params = { page_location: pageLocation, page_referrer: pageReferrer };
    gtag('set', params);
    // On client-side navigation Next.js updates document.title slightly after the route change.
    const timer = window.setTimeout(() => {
      gtag('event', 'page_view', { send_to: GOOGLE_TAG_ID, ...params, page_title: document.title });
    }, 150);
    return () => window.clearTimeout(timer);
  }, [analyticsAllowed, pathname]);

  useEffect(() => {
    if (isOpen && returnFocusRef.current) panelRef.current?.focus();
  }, [isOpen]);

  const choose = useCallback((choice: AnalyticsConsent) => {
    storeConsent(choice);
    setConsent(choice);
    if (choice === 'denied') disableGoogleAnalytics();
    setIsOpen(false);
    returnFocusRef.current?.focus();
    returnFocusRef.current = null;
  }, []);

  if (!isOpen) return null;

  const close = () => {
    setIsOpen(false);
    returnFocusRef.current?.focus();
    returnFocusRef.current = null;
  };

  const buttonClass =
    'flex-1 sm:flex-none inline-flex items-center justify-center px-5 py-2.5 rounded-xl text-sm font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#00B4D8]';
  const buttonStyle = { background: '#0A2342', color: '#ffffff' };

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 px-4 pb-4 pointer-events-none">
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="false"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        tabIndex={-1}
        onKeyDown={(event) => {
          if (event.key === 'Escape' && consent !== null) close();
        }}
        className="pointer-events-auto max-w-3xl mx-auto rounded-2xl p-6 focus:outline-none"
        style={{ background: '#ffffff', border: '1px solid #E2E8F0', boxShadow: '0 8px 32px rgba(10,35,66,0.18)' }}
      >
        <h2 id={titleId} className="text-lg font-bold mb-2" style={{ color: '#0A2342' }}>
          {t.cookieConsent.title}
        </h2>
        <p id={descriptionId} className="text-sm leading-relaxed mb-4" style={{ color: '#475569' }}>
          {t.cookieConsent.description}{' '}
          <Link
            href={getLegalPageHref(locale, 'cookiePolicy')}
            className="font-medium underline"
            style={{ color: '#1E6FD9' }}
          >
            {t.cookieConsent.policyLink}
          </Link>
        </p>
        {consent !== null && (
          <p className="text-xs mb-4" style={{ color: '#64748B' }} aria-live="polite">
            {consent === 'granted' ? t.cookieConsent.currentGranted : t.cookieConsent.currentDenied}
          </p>
        )}
        <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
          <button type="button" className={buttonClass} style={buttonStyle} onClick={() => choose('denied')}>
            {t.cookieConsent.reject}
          </button>
          <button type="button" className={buttonClass} style={buttonStyle} onClick={() => choose('granted')}>
            {t.cookieConsent.accept}
          </button>
        </div>
      </div>
    </div>
  );
}
