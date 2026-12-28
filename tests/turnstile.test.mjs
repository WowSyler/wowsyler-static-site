// The Turnstile check of the contact endpoint. The tests marked "live" ask Cloudflare with its public test secrets.
import { afterEach, beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import './helpers/register-alias.mjs';

const { POST } = await import('../src/app/api/contact/route.ts');
const { register } = await import('../src/instrumentation.ts');
const { verifyTurnstile, readTurnstileMode } = await import('../src/lib/turnstile-verify.ts');

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const ALWAYS_PASSES = '1x0000000000000000000000000000000AA';
const ALWAYS_FAILS = '2x0000000000000000000000000000000AA';
const ALREADY_SPENT = '3x0000000000000000000000000000000AA';
const GOOD = { success: true, action: 'contact', hostname: 'wowsyler.com' };
const original = { env: { ...process.env }, fetch: globalThis.fetch, console: { ...console } };

let siteverify;
let calls;
let logs;
let visitor = 0;

const post = (fields = {}) =>
  POST(
    new Request('https://wowsyler.com/api/contact/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'CF-Connecting-IP': `203.0.113.${++visitor}` },
      body: JSON.stringify({ name: 'Ada', email: 'ada@example.com', subject: 'S', message: 'M', ...fields }),
    }),
  );
const sentMails = () => calls.filter(({ url }) => url.endsWith('/send'));

beforeEach(() => {
  calls = [];
  logs = [];
  siteverify = () => Response.json(GOOD);
  process.env = {
    ...original.env,
    NODE_ENV: 'production',
    MAIL_GATEWAY_TOKEN: 'test-token',
    CONTACT_TO_EMAIL: 'inbox@example.com',
    TURNSTILE_SECRET_KEY: 'production-secret',
  };
  globalThis.fetch = async (url, init) => {
    calls.push({ url: String(url), body: JSON.parse(init.body) });
    return String(url).includes('siteverify') ? siteverify() : Response.json({ id: 'm1' }, { status: 202 });
  };
  for (const level of ['info', 'warn', 'error']) console[level] = (line) => logs.push(String(line));
});

afterEach(() => {
  process.env = original.env;
  globalThis.fetch = original.fetch;
  Object.assign(console, original.console);
});

test('a valid token is checked with the secret, then the message is sent', async () => {
  assert.equal((await post({ turnstileToken: 'tok' })).status, 200);
  assert.deepEqual(calls[0].body, { secret: 'production-secret', response: 'tok' });
  assert.equal(sentMails().length, 1);
  assert.ok(!JSON.stringify(sentMails()).includes('tok"'), 'the token is not forwarded');
});

test('missing, oversized, spent or foreign tokens are refused and nothing is sent', async () => {
  for (const turnstileToken of [undefined, '', 42, 'x'.repeat(2049)]) {
    assert.equal((await post({ turnstileToken })).status, 403);
  }
  assert.equal(calls.length, 0);

  for (const answer of [
    { success: false, 'error-codes': ['invalid-input-response'] },
    { success: false, 'error-codes': ['timeout-or-duplicate'] },
    { ...GOOD, action: 'login' },
    { ...GOOD, action: undefined },
    { ...GOOD, hostname: 'evil.example' },
    {},
  ]) {
    siteverify = () => Response.json(answer);
    const response = await post({ turnstileToken: 'tok' });
    assert.equal(response.status, 403, JSON.stringify(answer));
    assert.equal((await response.json()).code, 'turnstile_failed');
  }
  assert.equal(sentMails().length, 0);
});

test('when Cloudflare cannot answer the message is refused with "try again"', async () => {
  for (const answer of [
    () => {
      throw new TypeError('network');
    },
    () => new Response('<html>', { status: 502 }),
    () => Response.json({ success: false, 'error-codes': ['internal-error'] }),
    () => Response.json({ success: false, 'error-codes': ['invalid-input-secret'] }, { status: 400 }),
  ]) {
    siteverify = answer;
    const response = await post({ turnstileToken: 'tok' });
    assert.equal(response.status, 503);
    assert.equal((await response.json()).code, 'turnstile_unavailable');
  }
  assert.equal(sentMails().length, 0);
  assert.equal(logs.length, 4);
  assert.doesNotMatch(logs.join('\n'), /production-secret|tok\b/);
});

test('without the secret the form works and startup says the check is off', async () => {
  delete process.env.TURNSTILE_SECRET_KEY;
  assert.equal((await post()).status, 200);
  assert.equal(calls.length, 1);
  register();
  assert.match(logs.at(-1), /Turnstile is DISABLED.*TURNSTILE_SECRET_KEY/);
});

test('a Cloudflare test secret is refused in production and reported at startup', async () => {
  for (const secret of [ALWAYS_PASSES, ALWAYS_FAILS, ALREADY_SPENT]) {
    process.env.TURNSTILE_SECRET_KEY = secret;
    assert.equal(readTurnstileMode(), 'misconfigured');
    assert.equal((await post({ turnstileToken: 'tok' })).status, 503);
  }
  assert.equal(calls.length, 0);
  register();
  assert.match(logs.at(-1), /test key/);
});

test('production uses the real site key', async () => {
  const { TURNSTILE_SITE_KEY } = await import('../src/lib/turnstile.ts?production');
  assert.match(TURNSTILE_SITE_KEY, /^0x4/);
});

test('the secret and the server check stay out of client code', () => {
  for (const path of ['../src/lib/turnstile.ts', '../src/components/Turnstile.tsx', '../src/views/ContactView.tsx']) {
    assert.doesNotMatch(read(path), /TURNSTILE_SECRET_KEY|from '@\/lib\/turnstile-verify'/, path);
  }
});

for (const [name, secret, expected] of [
  ['always passes', ALWAYS_PASSES, 'passed'],
  ['always fails', ALWAYS_FAILS, 'rejected'],
  ['already spent', ALREADY_SPENT, 'rejected'],
]) {
  test(`live: Cloudflare test secret that ${name}`, async () => {
    process.env.NODE_ENV = 'development';
    process.env.TURNSTILE_SECRET_KEY = secret;
    globalThis.fetch = original.fetch;
    assert.equal(await verifyTurnstile('XXXX.DUMMY.TOKEN.XXXX', 'contact'), expected);
  });
}
