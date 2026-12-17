import type {
  InquiryRequest,
  InquiryValidationResult,
  UnitInterest,
} from '@/domain/entities/Inquiry';
import type { ISecuritySanitizer } from '@/domain/services/ISecuritySanitizer';

const ALLOWED_UNITS: readonly UnitInterest[] = [
  'D1 (2+1)',
  'D2 (2+1)',
  'Çatı Dubleks',
  'Genel Bilgi',
];

export class InquiryService {
  constructor(private readonly sanitizer: ISecuritySanitizer) {}

  validateAndSanitize(raw: Partial<InquiryRequest>): InquiryValidationResult {
    const errors: Record<string, string> = {};

    const rawFields = [raw.fullName, raw.email, raw.phone, raw.message];
    if (rawFields.some((val) => typeof val === 'string' && this.sanitizer.containsDangerousPayload(val))) {
      return {
        isValid: false,
        errors: {
          form: 'Güvenlik nedeniyle geçersiz karakter veya kod dizisi algılandı.',
        },
      };
    }

    const fullName = this.sanitizer.sanitizeText(raw.fullName ?? '', 100);
    const email = this.sanitizer.sanitizeText(raw.email ?? '', 160);
    const phone = this.sanitizer.sanitizeText(raw.phone ?? '', 24);
    const message = this.sanitizer.sanitizeText(raw.message ?? '', 1000);
    const unitInterest: UnitInterest = ALLOWED_UNITS.includes(raw.unitInterest as UnitInterest)
      ? (raw.unitInterest as UnitInterest)
      : 'Genel Bilgi';
    const consentAccepted = raw.consentAccepted === true;

    if (fullName.length < 2) {
      errors.fullName = 'Lütfen geçerli bir ad soyad giriniz (en az 2 karakter).';
    }

    if (!this.sanitizer.isValidEmail(email)) {
      errors.email = 'Lütfen geçerli bir e-posta adresi giriniz.';
    }

    if (!this.sanitizer.isValidPhone(phone)) {
      errors.phone = 'Lütfen geçerli bir telefon numarası giriniz (örn. 05XX XXX XX XX).';
    }

    if (message.length < 10) {
      errors.message = 'Mesajınız en az 10 karakter olmalıdır.';
    }

    if (!consentAccepted) {
      errors.consentAccepted = 'KVKK aydınlatma metnini onaylamanız gerekmektedir.';
    }

    if (Object.keys(errors).length > 0) {
      return { isValid: false, errors };
    }

    return {
      isValid: true,
      sanitized: {
        fullName,
        email,
        phone,
        unitInterest,
        message,
        consentAccepted,
      },
      errors: {},
    };
  }

  generateReferenceCode(): string {
    const randomPart = Math.random().toString(36).substring(2, 7).toUpperCase();
    return `TP-${randomPart}`;
  }
}
