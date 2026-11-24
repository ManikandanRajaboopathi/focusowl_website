/**
 * Sliding-window rate limiter (in-memory).
 *
 * Design notes:
 * - Per-key (e.g. client IP) hit timestamps in a Map; old entries are pruned
 *   on read. No external dependency (no Redis) — sufficient for form throttling.
 * - Production note: for multi-instance deployments, the limiters should be
 *   backed by Redis or an edge WAF; the API routes degrade gracefully on
 *   limiter errors (fail open, see API routes).
 *
 * Limits come from env (set in `.env.example`).
 */

export interface RateLimiterOptions {
  max: number;
  windowMs: number;
}

export class SlidingWindowRateLimiter {
  private readonly hits = new Map<string, number[]>();

  constructor(private readonly opts: RateLimiterOptions) {}

  /**
   * Returns `true` if the call is allowed, `false` if the key is at the limit.
   */
  allow(key: string): boolean {
    const now = Date.now();
    const fresh = (this.hits.get(key) ?? []).filter((t) => now - t < this.opts.windowMs);
    if (fresh.length >= this.opts.max) {
      this.hits.set(key, fresh);
      return false;
    }
    fresh.push(now);
    this.hits.set(key, fresh);
    return true;
  }

  /** Reset a key's window (used by tests). */
  reset(key: string): void {
    this.hits.delete(key);
  }
}

const positiveInt = (v: string | undefined, fallback: number): number => {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : fallback;
};

/** Module-level limiters for the two API endpoints (env-driven). */
export const contactRateLimiter = new SlidingWindowRateLimiter({
  max: positiveInt(process.env.RATE_LIMIT_MAX_CONTACT, 10),
  windowMs: positiveInt(process.env.RATE_LIMIT_WINDOW_MS_CONTACT, 60 * 60 * 1000),
});

export const earlyAccessRateLimiter = new SlidingWindowRateLimiter({
  max: positiveInt(process.env.RATE_LIMIT_MAX_EARLY_ACCESS, 5),
  windowMs: positiveInt(process.env.RATE_LIMIT_WINDOW_MS_EARLY_ACCESS, 60 * 60 * 1000),
});
