/** Server-side Turnstile check. Import only from server code: the secret key never leaves the server. */

const SITEVERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
const SITEVERIFY_TIMEOUT_MS = 10_000;
const MAX_TOKEN_LENGTH = 2048;
const ALLOWED_HOSTNAME = 'wowsyler.com';
/** Cloudflare's published test secrets (always pass, always fail, already spent). */
const TEST_SECRET = /^[123]x0+AA$/;

type Env = Record<string, string | undefined>;

/** `misconfigured`: a test secret in production, which would accept every visitor. Requests are then refused. */
export type TurnstileMode = 'enabled' | 'disabled' | 'misconfigured';

export function readTurnstileMode(env: Env = process.env): TurnstileMode {
  const secret = env.TURNSTILE_SECRET_KEY?.trim();
  if (!secret) return 'disabled';
  return env.NODE_ENV === 'production' && TEST_SECRET.test(secret) ? 'misconfigured' : 'enabled';
}

export type TurnstileResult = 'passed' | 'rejected' | 'unavailable';

type SiteverifyResponse = { success?: boolean; action?: string; hostname?: string; 'error-codes'?: string[] };

export async function verifyTurnstile(token: string, action: string): Promise<TurnstileResult> {
  const mode = readTurnstileMode();
  if (mode === 'disabled') return 'passed';
  if (mode === 'misconfigured') {
    console.error('[turnstile] TURNSTILE_SECRET_KEY is a Cloudflare test key; the request was refused');
    return 'unavailable';
  }
  if (!token || token.length > MAX_TOKEN_LENGTH) return 'rejected';

  const secret = process.env.TURNSTILE_SECRET_KEY!.trim();
  let result: SiteverifyResponse;
  try {
    const response = await fetch(SITEVERIFY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ secret, response: token }),
      signal: AbortSignal.timeout(SITEVERIFY_TIMEOUT_MS),
      cache: 'no-store',
    });
    // A refusal also comes back as JSON (possibly with a 4xx status), so the body decides, not the status.
    result = (await response.json()) as SiteverifyResponse;
  } catch (error) {
    console.error(`[turnstile] siteverify unreachable (${error instanceof Error ? error.name : 'unknown'})`);
    return 'unavailable';
  }

  const codes = result['error-codes'] ?? [];
  if (result.success !== true) {
    if (codes.some((code) => ['invalid-input-secret', 'missing-input-secret', 'internal-error'].includes(code))) {
      console.error(`[turnstile] siteverify could not check the token: ${codes.join(', ')}`);
      return 'unavailable';
    }
    return 'rejected';
  }

  // Test secrets answer with a fixed hostname and no action; they are refused above in production.
  if (TEST_SECRET.test(secret)) return 'passed';

  return result.action === action && result.hostname === ALLOWED_HOSTNAME ? 'passed' : 'rejected';
}
