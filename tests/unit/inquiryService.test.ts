import { describe, expect, it } from 'vitest';
import { InquiryService } from '@/application/services/InquiryService';
import { SecuritySanitizer } from '@/infrastructure/security/SecuritySanitizer';

describe('InquiryService', () => {
  const service = new InquiryService(new SecuritySanitizer());

  it('accepts and sanitizes a valid inquiry', () => {
    const result = service.validateAndSanitize({
      fullName: '  Ahmet Yılmaz  ',
      email: 'ahmet@example.com',
      phone: '0532 555 44 33',
      unitInterest: 'D1 (2+1)',
      message: 'D1 daire için yerinde sunum randevusu talep ediyorum.',
      consentAccepted: true,
    });

    expect(result.isValid).toBe(true);
    expect(result.sanitized?.fullName).toBe('Ahmet Yılmaz');
    expect(result.sanitized?.unitInterest).toBe('D1 (2+1)');
  });

  it('rejects requests containing dangerous XSS payloads', () => {
    const result = service.validateAndSanitize({
      fullName: 'Test User',
      email: 'test@example.com',
      phone: '0532 555 44 33',
      unitInterest: 'D1 (2+1)',
      message: '<script>fetch("https://evil.test")</script> randevu',
      consentAccepted: true,
    });

    expect(result.isValid).toBe(false);
    expect(result.errors.form).toBeDefined();
  });

  it('returns field errors when required fields are invalid or missing', () => {
    const result = service.validateAndSanitize({
      fullName: 'A',
      email: 'bad-email',
      phone: '123',
      message: 'Kısa',
      consentAccepted: false,
    });

    expect(result.isValid).toBe(false);
    expect(result.errors.fullName).toBeDefined();
    expect(result.errors.email).toBeDefined();
    expect(result.errors.phone).toBeDefined();
    expect(result.errors.message).toBeDefined();
    expect(result.errors.consentAccepted).toBeDefined();
  });

  it('generates formatted reference codes', () => {
    const code = service.generateReferenceCode();
    expect(code).toMatch(/^TP-[A-Z0-9]{4,5}$/);
  });
});
