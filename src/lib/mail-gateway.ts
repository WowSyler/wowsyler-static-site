/**
 * Central mail gateway, the only way this site sends email: POST {MAIL_GATEWAY_URL}/send with the per-app Bearer token.
 * 202 (queued) or 200 (duplicate) is success; 403, 408, 429, 5xx, network errors and timeouts are transient; anything
 * else (400, 401, 413) is permanent. The token and the gateway's response body are never logged or returned.
 */
export const DEFAULT_MAIL_GATEWAY_URL = 'https://mail-gateway.wowsyler.workers.dev';
/** Must be an address on wowsyler.com: subdomain senders are accepted by the gateway but may never be delivered. */
export const DEFAULT_CONTACT_FROM_EMAIL = 'noreply@wowsyler.com';

const MAIL_GATEWAY_TIMEOUT_MS = 15_000;

/** Same shape the mail gateway accepts (no whitespace, '@' or angle brackets in either part). */
export const EMAIL_REGEX = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;

type Env = Record<string, string | undefined>;

export type MailConfig = {
  url: string;
  token: string;
  from: string;
  to: string;
  /** Names of the variables that are missing or malformed; email is off unless this is empty. */
  problems: string[];
};

export type OutgoingEmail = {
  fromName: string;
  replyTo?: string;
  subject: string;
  text: string;
  html: string;
};

export type MailResult = { ok: true; id: string | null } | { ok: false; transient: boolean; reason: string };

export function readMailConfig(env: Env = process.env): MailConfig {
  const config = {
    url: env.MAIL_GATEWAY_URL?.trim() || DEFAULT_MAIL_GATEWAY_URL,
    token: env.MAIL_GATEWAY_TOKEN?.trim() ?? '',
    from: env.CONTACT_FROM_EMAIL?.trim() || DEFAULT_CONTACT_FROM_EMAIL,
    to: env.CONTACT_TO_EMAIL?.trim() ?? '',
  };

  return {
    ...config,
    problems: [
      ...(URL.canParse(config.url) ? [] : ['MAIL_GATEWAY_URL']),
      ...(config.token ? [] : ['MAIL_GATEWAY_TOKEN']),
      ...(EMAIL_REGEX.test(config.from) ? [] : ['CONTACT_FROM_EMAIL']),
      ...(EMAIL_REGEX.test(config.to) ? [] : ['CONTACT_TO_EMAIL']),
    ],
  };
}

/** Keeps the first characters only, so development logs never hold a full address or subject. */
export function maskForLog(value: string) {
  const at = value.lastIndexOf('@');
  if (at > 0) return `${value.slice(0, 1)}***${value.slice(at)}`;
  return value ? `${value.slice(0, 3)}***` : '(empty)';
}

export async function sendViaGateway(config: MailConfig, email: OutgoingEmail): Promise<MailResult> {
  let response: Response;
  try {
    response = await fetch(`${config.url.replace(/\/+$/, '')}/send`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${config.token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: { email: config.from, name: email.fromName },
        to: [config.to],
        ...(email.replyTo ? { replyTo: email.replyTo } : {}),
        subject: email.subject,
        text: email.text,
        html: email.html,
      }),
      signal: AbortSignal.timeout(MAIL_GATEWAY_TIMEOUT_MS),
      cache: 'no-store',
    });
  } catch (error) {
    return { ok: false, transient: true, reason: `unreachable (${error instanceof Error ? error.name : 'unknown'})` };
  }

  if (response.ok) {
    const body = (await response.json().catch(() => null)) as { id?: string } | null;
    return { ok: true, id: body?.id ?? null };
  }

  const transient = [403, 408, 429].includes(response.status) || response.status >= 500;
  return { ok: false, transient, reason: `status ${response.status}` };
}
