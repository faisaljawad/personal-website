/**
 * A fixed-window rate limit per visitor, kept in server memory.
 * Each Vercel instance keeps its own counts and loses them on restart, so this stops a single visitor from
 * draining the free Groq quota rather than enforcing an exact limit. That is enough for a portfolio.
 */
export function createRateLimit(limit: number, windowMs: number) {
  const windows = new Map<string, { count: number; resetAt: number }>();

  /** Counts one request. Returns the seconds to wait when the visitor is over the limit, otherwise 0. */
  return function check(key: string, now = Date.now()): number {
    // Drop finished windows now and then, so memory does not grow with every visitor.
    if (windows.size > 5000) for (const [k, w] of windows) if (w.resetAt <= now) windows.delete(k);

    const window = windows.get(key);
    if (!window || window.resetAt <= now) {
      windows.set(key, { count: 1, resetAt: now + windowMs });
      return 0;
    }
    if (window.count >= limit) return Math.ceil((window.resetAt - now) / 1000);
    window.count++;
    return 0;
  };
}
