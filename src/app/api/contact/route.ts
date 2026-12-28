import { NextResponse } from 'next/server';
import { BRAND_DISPLAY, BRAND_SHORT } from '@/lib/brand';
import { EMAIL_REGEX, maskForLog, readMailConfig, sendViaGateway } from '@/lib/mail-gateway';
import { clientKey, createRateLimiter } from '@/lib/rate-limit';
import { SERVICE_KEYS } from '@/lib/services';
import { TURNSTILE_CONTACT_ACTION } from '@/lib/turnstile';
import { verifyTurnstile } from '@/lib/turnstile-verify';

const SEND_FAILURE_MESSAGE = 'The message could not be sent right now. Please try again later.';
const MAX_NAME_LENGTH = 120;
const MAX_EMAIL_LENGTH = 160;
const MAX_SUBJECT_LENGTH = 200;
const MAX_MESSAGE_LENGTH = 5000;
const MAX_BUDGET_LENGTH = 80;
// Optional field; only these values are accepted.
const PROJECT_TYPES: readonly string[] = [...SERVICE_KEYS, 'other'];

type ContactPayload = {
  name: string;
  email: string;
  subject: string;
  message: string;
  projectType: string;
  budget: string;
};

export const runtime = 'nodejs';

const MAX_BODY_BYTES = 64 * 1024;
const hitRateLimit = createRateLimiter(10, 10 * 60 * 1000);
/** All visitors together, counted only for messages about to be sent: holds even if the visitor address is forged. */
const hitTotalLimit = createRateLimiter(100, 60 * 60 * 1000);

function tooManyRequests(retryAfter: number) {
  return NextResponse.json(
    { error: 'Too many messages. Please try again later.', code: 'rate_limited' },
    { status: 429, headers: { 'Retry-After': String(retryAfter) } },
  );
}

/** Reads at most `MAX_BODY_BYTES`; null means the body is larger. */
async function readLimitedBody(request: Request) {
  const chunks: Uint8Array[] = [];
  let size = 0;
  for await (const chunk of request.body ?? []) {
    size += chunk.byteLength;
    if (size > MAX_BODY_BYTES) return null;
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString('utf8');
}

function normalizeText(value: unknown) {
  return typeof value === 'string' ? value.trim() : '';
}

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function buildPlainTextEmail({ name, email, subject, message, projectType, budget }: ContactPayload) {
  return [
    'New website contact submission',
    '',
    `Name: ${name}`,
    `Email: ${email}`,
    `Subject: ${subject}`,
    ...(projectType ? [`Project type: ${projectType}`] : []),
    ...(budget ? [`Budget: ${budget}`] : []),
    '',
    'Message:',
    message,
  ].join('\n');
}

function buildHtmlEmail({ name, email, subject, message, projectType, budget }: ContactPayload) {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message).replaceAll('\n', '<br />');
  const optionalRows = [
    projectType ? `<p><strong>Project type:</strong> ${escapeHtml(projectType)}</p>` : '',
    budget ? `<p><strong>Budget:</strong> ${escapeHtml(budget)}</p>` : '',
  ].join('');

  return `
    <div style="font-family: Arial, sans-serif; color: #0f172a; line-height: 1.6;">
      <h2 style="margin-bottom: 16px;">New website contact submission</h2>
      <p><strong>Name:</strong> ${safeName}</p>
      <p><strong>Email:</strong> ${safeEmail}</p>
      <p><strong>Subject:</strong> ${safeSubject}</p>
      ${optionalRows}
      <p><strong>Message:</strong></p>
      <div style="padding: 16px; border: 1px solid #cbd5e1; border-radius: 12px; background: #f8fafc;">
        ${safeMessage}
      </div>
    </div>
  `;
}

function validatePayload(payload: ContactPayload) {
  if (!payload.name || !payload.email || !payload.subject || !payload.message) {
    return 'All fields are required.';
  }

  if (!EMAIL_REGEX.test(payload.email)) {
    return 'Please provide a valid email address.';
  }

  if (payload.name.length > MAX_NAME_LENGTH) {
    return 'Name is too long.';
  }

  if (payload.email.length > MAX_EMAIL_LENGTH) {
    return 'Email is too long.';
  }

  if (payload.subject.length > MAX_SUBJECT_LENGTH) {
    return 'Subject is too long.';
  }

  if (payload.message.length > MAX_MESSAGE_LENGTH) {
    return 'Message is too long.';
  }

  if (payload.projectType && !PROJECT_TYPES.includes(payload.projectType)) {
    return 'Project type is not valid.';
  }

  if (payload.budget.length > MAX_BUDGET_LENGTH) {
    return 'Budget is too long.';
  }

  return null;
}

export async function POST(request: Request) {
  const retryAfter = hitRateLimit(clientKey(request.headers));
  if (retryAfter > 0) return tooManyRequests(retryAfter);

  // Browsers send a cross-site JSON request only after a CORS preflight, which this route never allows.
  if (!request.headers.get('content-type')?.toLowerCase().startsWith('application/json')) {
    return NextResponse.json({ error: 'Content-Type must be application/json.' }, { status: 415 });
  }

  const text = await readLimitedBody(request);
  if (text === null) {
    return NextResponse.json({ error: 'The message is too large.' }, { status: 413 });
  }

  let rawBody: unknown;

  try {
    rawBody = JSON.parse(text);
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 });
  }

  const payload: ContactPayload = {
    name: normalizeText((rawBody as Record<string, unknown>)?.name),
    email: normalizeText((rawBody as Record<string, unknown>)?.email),
    subject: normalizeText((rawBody as Record<string, unknown>)?.subject),
    message: normalizeText((rawBody as Record<string, unknown>)?.message),
    projectType: normalizeText((rawBody as Record<string, unknown>)?.projectType),
    budget: normalizeText((rawBody as Record<string, unknown>)?.budget),
  };

  const validationError = validatePayload(payload);

  if (validationError) {
    return NextResponse.json({ error: validationError }, { status: 400 });
  }

  // After validation, so a typing mistake does not use up the visitor's single-use token.
  const turnstile = await verifyTurnstile(
    normalizeText((rawBody as Record<string, unknown>)?.turnstileToken),
    TURNSTILE_CONTACT_ACTION,
  );
  if (turnstile === 'rejected') {
    return NextResponse.json({ error: 'The security check failed. Please try again.', code: 'turnstile_failed' }, { status: 403 });
  }
  if (turnstile === 'unavailable') {
    return NextResponse.json(
      { error: 'The security check is not available right now. Please try again.', code: 'turnstile_unavailable' },
      { status: 503 },
    );
  }

  const config = readMailConfig();
  const subject = `${BRAND_DISPLAY.tr} contact form: ${payload.subject}`;

  if (config.problems.length > 0) {
    if (process.env.NODE_ENV !== 'production') {
      console.info(`[contact] email is off, message not sent (to ${maskForLog(config.to)}, subject ${maskForLog(payload.subject)})`);
      return NextResponse.json({ ok: true, id: null });
    }

    console.error(`[contact] message NOT delivered, email is disabled; missing or invalid: ${config.problems.join(', ')}`);
    return NextResponse.json({ error: SEND_FAILURE_MESSAGE }, { status: 503 });
  }

  const totalRetryAfter = hitTotalLimit('all');
  if (totalRetryAfter > 0) {
    console.error('[contact] message NOT delivered, the hourly total for all visitors is used up');
    return tooManyRequests(totalRetryAfter);
  }

  const result = await sendViaGateway(config, {
    fromName: BRAND_SHORT,
    // The visitor's address is validated above; replies go straight to them.
    replyTo: payload.email,
    subject,
    text: buildPlainTextEmail(payload),
    html: buildHtmlEmail(payload),
  });

  if (!result.ok) {
    console.error(`[contact] mail gateway failed: ${result.reason} (${result.transient ? 'transient' : 'permanent'})`);
    return NextResponse.json({ error: SEND_FAILURE_MESSAGE }, { status: result.transient ? 503 : 502 });
  }

  return NextResponse.json({ ok: true, id: result.id });
}
