import { describe, expect, it } from 'vitest';
import { RateLimiter } from '@/infrastructure/security/RateLimiter';

describe('RateLimiter', () => {
  it('allows requests within the configured window and blocks excess requests', () => {
    const limiter = new RateLimiter(3, 60_000);
    const t0 = 1_000_000;

    expect(limiter.check('127.0.0.1', t0).allowed).toBe(true);
    expect(limiter.check('127.0.0.1', t0 + 100).allowed).toBe(true);
    expect(limiter.check('127.0.0.1', t0 + 200).allowed).toBe(true);

    const blocked = limiter.check('127.0.0.1', t0 + 300);
    expect(blocked.allowed).toBe(false);
    expect(blocked.remaining).toBe(0);
    expect(blocked.retryAfterMs).toBeGreaterThan(0);
  });

  it('resets quota after the window expires', () => {
    const limiter = new RateLimiter(2, 10_000);
    const t0 = 5_000_000;

    expect(limiter.check('10.0.0.1', t0).allowed).toBe(true);
    expect(limiter.check('10.0.0.1', t0 + 100).allowed).toBe(true);
    expect(limiter.check('10.0.0.1', t0 + 200).allowed).toBe(false);

    const afterWindow = limiter.check('10.0.0.1', t0 + 10_001);
    expect(afterWindow.allowed).toBe(true);
    expect(afterWindow.remaining).toBe(1);
  });
});
