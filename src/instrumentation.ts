import { readMailConfig } from '@/lib/mail-gateway';
import { readTurnstileMode } from '@/lib/turnstile-verify';

/** Runs once when the server starts: says in the log what the missing settings switch off. */
export function register() {
  const { problems } = readMailConfig();
  if (problems.length > 0) {
    console.warn(`[startup] email is DISABLED, contact form messages are not delivered; missing or invalid: ${problems.join(', ')}`);
  }

  const turnstile = readTurnstileMode();
  if (turnstile === 'disabled') {
    console.warn('[startup] Turnstile is DISABLED, the contact form is not protected against bots; missing: TURNSTILE_SECRET_KEY');
  } else if (turnstile === 'misconfigured') {
    console.error('[startup] TURNSTILE_SECRET_KEY is a Cloudflare test key; contact form messages are refused until it is replaced');
  }
}
