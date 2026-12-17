interface RateLimitEntry {
  count: number;
  resetAt: number;
}

export class RateLimiter {
  private readonly store = new Map<string, RateLimitEntry>();
  private readonly maxRequests: number;
  private readonly windowMs: number;

  constructor(maxRequests = 5, windowMs = 60_000) {
    this.maxRequests = maxRequests;
    this.windowMs = windowMs;
  }

  check(key: string, now = Date.now()): { allowed: boolean; remaining: number; retryAfterMs: number } {
    this.cleanupExpired(now);

    const safeKey = key || 'anonymous';
    const existing = this.store.get(safeKey);

    if (!existing || now >= existing.resetAt) {
      this.store.set(safeKey, {
        count: 1,
        resetAt: now + this.windowMs,
      });
      return {
        allowed: true,
        remaining: Math.max(0, this.maxRequests - 1),
        retryAfterMs: 0,
      };
    }

    if (existing.count >= this.maxRequests) {
      return {
        allowed: false,
        remaining: 0,
        retryAfterMs: Math.max(0, existing.resetAt - now),
      };
    }

    existing.count += 1;
    return {
      allowed: true,
      remaining: Math.max(0, this.maxRequests - existing.count),
      retryAfterMs: 0,
    };
  }

  private cleanupExpired(now: number): void {
    for (const [k, entry] of this.store.entries()) {
      if (now >= entry.resetAt) {
        this.store.delete(k);
      }
    }
  }
}
