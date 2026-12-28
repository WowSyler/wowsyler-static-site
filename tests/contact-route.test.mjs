// The contact endpoint against a fake mail gateway: no real email is sent.
import { afterEach, beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import './helpers/register-alias.mjs';

const { POST } = await import('../src/app/api/contact/route.ts');
const { GET: health } = await import('../src/app/api/health/route.ts');
const { register } = await import('../src/instrumentation.ts');
const { DEFAULT_CONTACT_FROM_EMAIL, DEFAULT_MAIL_GATEWAY_URL, maskForLog } = await import('../src/lib/mail-gateway.ts');
const { clientKey, createRateLimiter } = await import('../src/lib/rate-limit.ts');

const MESSAGE = { name: 'Ada', email: 'ada@example.com', subject: 'Secret project', message: 'Hello <b>there</b>' };
const original = { env: { ...process.env }, fetch: globalThis.fetch, console: { ...console } };

let calls;
let logs;
let gateway;

let visitor = 0;

/** Every call is a different visitor unless `ip` is given, so tests do not share a rate limit. */
const post = (body = MESSAGE, { ip = `192.0.2.${++visitor}`, type = 'application/json' } = {}) =>
  POST(
    new Request('https://wowsyler.com/api/contact/', {
      method: 'POST',
      headers: { 'Content-Type': type, 'CF-Connecting-IP': ip },
      body: JSON.stringify(body),
    }),
  );

beforeEach(() => {
  calls = [];
  logs = [];
  gateway = () => Response.json({ ok: true, id: 'm1' }, { status: 202 });
  process.env = { ...original.env, NODE_ENV: 'production', MAIL_GATEWAY_TOKEN: 'test-token', CONTACT_TO_EMAIL: 'inbox@example.com' };
  for (const name of ['MAIL_GATEWAY_URL', 'CONTACT_FROM_EMAIL', 'TURNSTILE_SECRET_KEY']) delete process.env[name];
  globalThis.fetch = async (url, init) => {
    calls.push({ url: String(url), init });
    return gateway();
  };
  for (const level of ['info', 'warn', 'error']) console[level] = (line) => logs.push(String(line));
});

afterEach(() => {
  process.env = original.env;
  globalThis.fetch = original.fetch;
  Object.assign(console, original.console);
});

test('sends through the gateway with the default URL and sender', async () => {
  const response = await post();
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true, id: 'm1' });
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, `${DEFAULT_MAIL_GATEWAY_URL}/send`);
  assert.equal(calls[0].init.headers.Authorization, 'Bearer test-token');
  const sent = JSON.parse(calls[0].init.body);
  assert.deepEqual(sent.from, { email: DEFAULT_CONTACT_FROM_EMAIL, name: 'WowSyler' });
  assert.deepEqual(sent.to, ['inbox@example.com']);
  assert.equal(sent.replyTo, 'ada@example.com');
  assert.match(sent.html, /Hello &lt;b&gt;there/);
});

test('gateway failures: transient is 503, permanent is 502, and nothing sensitive leaks', async () => {
  for (const [status, expected] of [[403, 503], [408, 503], [429, 503], [500, 503], [400, 502], [401, 502], [413, 502]]) {
    gateway = () => new Response('gateway detail', { status });
    const response = await post();
    assert.equal(response.status, expected, String(status));
    assert.doesNotMatch(await response.text(), /gateway detail|token/i);
  }
  gateway = () => {
    throw new TypeError('network');
  };
  assert.equal((await post()).status, 503);
  assert.equal(logs.length, 8);
  assert.doesNotMatch(logs.join('\n'), /test-token|gateway detail|ada@example\.com/);
});

test('production without a token: the failure is visible to the visitor, the log, the health check and at startup', async () => {
  delete process.env.MAIL_GATEWAY_TOKEN;
  const response = await post();
  assert.equal(response.status, 503);
  assert.doesNotMatch(await response.text(), /MAIL_GATEWAY/);
  assert.equal(calls.length, 0);
  assert.match(logs[0], /NOT delivered.*MAIL_GATEWAY_TOKEN/);
  assert.deepEqual(await health().json(), { status: 'ok', email: 'disabled', turnstile: 'disabled' });
  register();
  assert.match(logs[1], /email is DISABLED.*MAIL_GATEWAY_TOKEN/);
});

test('with every setting present the health check says so and startup is silent', async () => {
  process.env.TURNSTILE_SECRET_KEY = 'real-looking-secret';
  assert.deepEqual(await health().json(), { status: 'ok', email: 'enabled', turnstile: 'enabled' });
  register();
  assert.deepEqual(logs, []);
});

test('development without a token: nothing is sent and the log is masked', async () => {
  process.env.NODE_ENV = 'development';
  delete process.env.MAIL_GATEWAY_TOKEN;
  assert.equal((await post()).status, 200);
  assert.equal(calls.length, 0);
  assert.match(logs[0], /i\*\*\*@example\.com.*Sec\*\*\*/);
  assert.doesNotMatch(logs[0], /inbox@|Secret project|ada@/);
  assert.equal(maskForLog(''), '(empty)');
});

test('invalid submissions never reach the gateway', async () => {
  for (const body of [{}, null, { ...MESSAGE, email: 'nope' }, { ...MESSAGE, projectType: 'unknown' }, { ...MESSAGE, message: 'x'.repeat(5001) }]) {
    assert.equal((await post(body)).status, 400);
  }
  assert.equal(calls.length, 0);
});

test('one visitor can make ten attempts per window, others are not affected', async () => {
  for (let i = 0; i < 10; i += 1) assert.equal((await post(MESSAGE, { ip: '2001:db8::1' })).status, 200);
  // Same /64, different address.
  const limited = await post(MESSAGE, { ip: '2001:0db8:0:0:ffff::2' });
  assert.equal(limited.status, 429);
  assert.ok(Number(limited.headers.get('Retry-After')) > 0);
  assert.equal(calls.length, 10);
  assert.equal((await post(MESSAGE, { ip: '2001:db8:0:1::1' })).status, 200);
});

test('a malformed visitor address shares one limit instead of getting its own', () => {
  for (const ip of ['', 'x', '1.2.3', 'a:b', '1.2.3.4, 5.6.7.8']) {
    assert.equal(clientKey(new Headers({ 'CF-Connecting-IP': ip })), 'unknown', ip);
  }
  assert.equal(clientKey(new Headers({ 'CF-Connecting-IP': '192.0.2.7' })), '192.0.2.7');
});

test('rate limit windows expire', () => {
  const hit = createRateLimiter(1, 1000);
  assert.deepEqual([hit('a', 0), hit('a', 500), hit('b', 500), hit('a', 1000)], [0, 1, 0, 0]);
});

test('oversized bodies and cross-site form posts are refused', async () => {
  assert.equal((await post({ ...MESSAGE, message: 'x'.repeat(70_000) })).status, 413);
  assert.equal((await post(MESSAGE, { type: 'text/plain' })).status, 415);
  assert.equal(calls.length, 0);
});

test('the gateway is the only mail path', () => {
  const { dependencies } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
  assert.deepEqual(Object.keys(dependencies).sort(), ['next', 'react', 'react-dom']);
});

// Last on purpose: it uses up the hourly total shared by the whole file.
test('forged visitor addresses cannot get past the total limit', async () => {
  let limited;
  for (let i = 0; i < 101 && !limited; i += 1) {
    const response = await post(MESSAGE, { ip: `198.51.100.${i}` });
    if (response.status === 429) limited = response;
  }
  assert.ok(limited, 'the total limit must stop the sends');
  assert.ok(calls.length <= 100);
  assert.match(logs.at(-1), /hourly total/);
});
