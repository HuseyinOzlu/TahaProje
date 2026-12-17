import type { ISecuritySanitizer } from '@/domain/services/ISecuritySanitizer';

const DANGEROUS_PATTERNS: readonly RegExp[] = [
  /<\s*script/i,
  /<\/\s*script/i,
  /javascript\s*:/i,
  /vbscript\s*:/i,
  /data\s*:\s*text\/html/i,
  /on\w+\s*=/i,
  /<\s*iframe/i,
  /<\s*object/i,
  /<\s*embed/i,
];

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const PHONE_REGEX = /^[+]?[0-9\s()-]{10,18}$/;

export class SecuritySanitizer implements ISecuritySanitizer {
  sanitizeText(input: string, maxLength = 500): string {
    if (typeof input !== 'string') {
      return '';
    }

    // Strip ASCII control characters (except newline/tab) and HTML tags
    const stripped = input
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
      .replace(/<[^>]*>?/gm, '')
      .replace(/\s+/g, ' ')
      .trim();

    return stripped.slice(0, maxLength);
  }

  isValidEmail(email: string): boolean {
    const clean = this.sanitizeText(email, 160);
    return EMAIL_REGEX.test(clean);
  }

  isValidPhone(phone: string): boolean {
    const clean = this.sanitizeText(phone, 24);
    const digitsOnly = clean.replace(/\D/g, '');
    return PHONE_REGEX.test(clean) && digitsOnly.length >= 10 && digitsOnly.length <= 15;
  }

  containsDangerousPayload(input: string): boolean {
    if (typeof input !== 'string') {
      return false;
    }
    return DANGEROUS_PATTERNS.some((pattern) => pattern.test(input));
  }
}
