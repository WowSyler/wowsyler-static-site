import { isIP } from 'node:net';

/**
 * Fixed-window limiter kept in this process. The site runs as a single container and nothing else shares the counters,
 * so a shared store (Redis) would add a dependency without changing the result.
 */
const MAX_KEYS = 10_000;

export function createRateLimiter(limit: number, windowMs: number) {
  const windows = new Map<string, { count: number; resetAt: number }>();

  /** Counts one attempt; returns 0 when allowed, otherwise the seconds to wait. */
  return function hit(key: string, now = Date.now()): number {
    const current = windows.get(key);
    if (current && current.resetAt > now) {
      current.count += 1;
      return current.count > limit ? Math.ceil((current.resetAt - now) / 1000) : 0;
    }

    windows.delete(key);
    if (windows.size >= MAX_KEYS) {
      for (const [stored, { resetAt }] of windows) if (resetAt <= now) windows.delete(stored);
      // Still full: drop the oldest entry so memory stays bounded.
      if (windows.size >= MAX_KEYS) windows.delete(windows.keys().next().value!);
    }
    windows.set(key, { count: 1, resetAt: now + windowMs });
    return 0;
  };
}

/**
 * The visitor's address as Cloudflare reports it; an IPv6 visitor owns a whole /64, so only that prefix counts.
 * A request that bypasses Cloudflare can forge the header, so callers also need a limit that does not depend on it.
 */
export function clientKey(headers: Headers) {
  const ip = headers.get('cf-connecting-ip')?.trim().toLowerCase();
  const version = ip ? isIP(ip) : 0;
  if (!ip || version === 0) return 'unknown';
  if (version === 4) return ip;

  const [head, tail] = ip.split('::');
  const left = head ? head.split(':') : [];
  const right = tail ? tail.split(':') : [];
  const groups = tail === undefined ? left : [...left, ...Array(Math.max(0, 8 - left.length - right.length)).fill('0'), ...right];
  return groups.slice(0, 4).map((group) => group.replace(/^0+(?=.)/, '')).join(':');
}
