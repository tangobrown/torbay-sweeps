/**
 * Small fixed-window rate limiter kept in memory.
 *
 * On serverless hosts (Vercel) each warm instance keeps its own window, so this
 * stops bursts from one client rather than enforcing a strict global limit.
 * The honeypot field catches most bots; swap this for Upstash/Vercel KV if a
 * shared limit is ever needed.
 */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

const hits = new Map<string, { count: number; resetAt: number }>();

export function rateLimit(key: string, now = performance.timeOrigin + performance.now()) {
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (v.resetAt <= now) hits.delete(k);
  }
  const entry = hits.get(key);
  if (!entry || entry.resetAt <= now) {
    hits.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return { allowed: true, retryAfter: 0 };
  }
  entry.count += 1;
  if (entry.count > MAX_REQUESTS) {
    return { allowed: false, retryAfter: Math.ceil((entry.resetAt - now) / 1000) };
  }
  return { allowed: true, retryAfter: 0 };
}
