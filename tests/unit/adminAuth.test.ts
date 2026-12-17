import { describe, expect, it } from 'vitest';
import {
  createSessionToken,
  verifyAdminCredentials,
  verifySessionToken,
} from '@/infrastructure/security/AdminAuth';

describe('AdminAuth', () => {
  it('verifies valid default admin credentials and rejects invalid ones', () => {
    expect(verifyAdminCredentials('tahaadmin', 'TahaProje2026!')).toBe(true);
    expect(verifyAdminCredentials('tahaadmin', 'wrong-pass')).toBe(false);
    expect(verifyAdminCredentials('wronguser', 'TahaProje2026!')).toBe(false);
  });

  it('creates and verifies HMAC-signed session tokens', () => {
    const now = 1_700_000_000_000;
    const token = createSessionToken('tahaadmin', now);
    const payload = verifySessionToken(token, now + 1000);

    expect(payload).not.toBeNull();
    expect(payload?.sub).toBe('tahaadmin');
  });

  it('rejects tampered or expired session tokens', () => {
    const now = 1_700_000_000_000;
    const token = createSessionToken('tahaadmin', now);
    const tampered = `${token}tamper`;

    expect(verifySessionToken(tampered, now + 1000)).toBeNull();
    expect(verifySessionToken(token, now + 9 * 60 * 60 * 1000)).toBeNull();
  });
});
