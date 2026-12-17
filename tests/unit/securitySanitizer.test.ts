import { describe, expect, it } from 'vitest';
import { SecuritySanitizer } from '@/infrastructure/security/SecuritySanitizer';

describe('SecuritySanitizer', () => {
  const sanitizer = new SecuritySanitizer();

  it('strips HTML tags and normalizes whitespace', () => {
    const result = sanitizer.sanitizeText('  <b>Taha</b>   Proje \n\t Test  ');
    expect(result).toBe('Taha Proje Test');
  });

  it('enforces maxLength truncation', () => {
    const longText = 'A'.repeat(200);
    expect(sanitizer.sanitizeText(longText, 50)).toHaveLength(50);
  });

  it('detects dangerous XSS payloads', () => {
    expect(sanitizer.containsDangerousPayload('<script>alert(1)</script>')).toBe(true);
    expect(sanitizer.containsDangerousPayload('javascript:alert(1)')).toBe(true);
    expect(sanitizer.containsDangerousPayload('<img src=x onerror=alert(1)>')).toBe(true);
    expect(sanitizer.containsDangerousPayload('Merhaba, daire hakkında bilgi almak istiyorum.')).toBe(false);
  });

  it('validates email addresses accurately', () => {
    expect(sanitizer.isValidEmail('iletisim@tahaproje.com')).toBe(true);
    expect(sanitizer.isValidEmail('invalid-email')).toBe(false);
    expect(sanitizer.isValidEmail('user@domain')).toBe(false);
  });

  it('validates Turkish and international phone numbers', () => {
    expect(sanitizer.isValidPhone('0532 123 45 67')).toBe(true);
    expect(sanitizer.isValidPhone('+90 532 123 45 67')).toBe(true);
    expect(sanitizer.isValidPhone('12345')).toBe(false);
    expect(sanitizer.isValidPhone('abc-def-ghij')).toBe(false);
  });
});
