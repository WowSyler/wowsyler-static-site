'use client';

import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { TURNSTILE_SITE_KEY } from '@/lib/turnstile';

type TurnstileApi = {
  render: (container: HTMLElement, options: Record<string, unknown>) => string | undefined;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const SCRIPT_URL = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
const LOAD_TIMEOUT_MS = 15_000;
const FLEXIBLE_MIN_WIDTH = 300;

let scriptPromise: Promise<TurnstileApi> | null = null;

function loadTurnstile() {
  if (window.turnstile) return Promise.resolve(window.turnstile);

  scriptPromise ??= new Promise<TurnstileApi>((resolve, reject) => {
    const script = document.createElement('script');
    const fail = () => {
      window.clearTimeout(timer);
      script.remove();
      scriptPromise = null; // the next attempt loads it again
      reject(new Error('turnstile script not available'));
    };
    const timer = window.setTimeout(fail, LOAD_TIMEOUT_MS);
    script.src = SCRIPT_URL;
    script.async = true;
    script.onerror = fail;
    script.onload = () => {
      window.clearTimeout(timer);
      if (window.turnstile) resolve(window.turnstile);
      else fail();
    };
    document.head.append(script);
  });

  return scriptPromise;
}

export type TurnstileState = { token: string; failed: boolean };

export const TURNSTILE_PENDING: TurnstileState = { token: '', failed: false };

interface TurnstileProps {
  action: string;
  /** Nothing is downloaded from Cloudflare until this is true. */
  active: boolean;
  onChange: (state: TurnstileState) => void;
  onRetry: () => void;
}

/** One widget for one submission: tokens are single use, so change the `key` to get a fresh one. */
export default function Turnstile({ action, active, onChange, onRetry }: TurnstileProps) {
  const { locale, t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const onChangeRef = useRef(onChange);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  useEffect(() => {
    const container = containerRef.current;
    if (!active || !container) return;

    let widgetId: string | undefined;
    let api: TurnstileApi | undefined;
    let cancelled = false;

    const report = (state: TurnstileState) => {
      if (cancelled) return;
      setFailed(state.failed);
      onChangeRef.current(state);
    };
    const fail = () => {
      report({ token: '', failed: true });
      return true; // handled here, no console error
    };

    loadTurnstile()
      .then((loaded) => {
        if (cancelled) return;
        api = loaded;
        widgetId = loaded.render(container, {
          sitekey: TURNSTILE_SITE_KEY,
          action,
          language: locale,
          theme: 'light',
          size: container.clientWidth < FLEXIBLE_MIN_WIDTH ? 'compact' : 'flexible',
          'response-field': false,
          callback: (token: string) => report({ token, failed: false }),
          'expired-callback': () => report(TURNSTILE_PENDING),
          'error-callback': fail,
          'unsupported-callback': fail,
        });
      })
      .catch(fail);

    return () => {
      cancelled = true;
      if (api && widgetId) api.remove(widgetId);
    };
  }, [action, active, locale]);

  return (
    <div>
      {/* Height reserved for the widget (compact below 398px screens) and no text line around its iframe, so the button never jumps. */}
      <div ref={containerRef} className="min-h-[65px] max-[398px]:min-h-[140px] text-[0px] leading-[0]" />
      {failed && (
        <p role="alert" className="text-sm mt-2" style={{ color: '#991B1B' }}>
          {t.contact.turnstileLoadError}{' '}
          <button type="button" onClick={onRetry} className="font-semibold underline">
            {t.contact.turnstileRetry}
          </button>
        </p>
      )}
    </div>
  );
}
