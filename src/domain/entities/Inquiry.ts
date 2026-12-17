export type UnitInterest = 'D1 (2+1)' | 'D2 (2+1)' | 'Çatı Dubleks' | 'Genel Bilgi';

export interface InquiryRequest {
  readonly fullName: string;
  readonly email: string;
  readonly phone: string;
  readonly unitInterest: UnitInterest;
  readonly message: string;
  readonly consentAccepted: boolean;
}

export interface InquiryValidationResult {
  readonly isValid: boolean;
  readonly sanitized?: InquiryRequest;
  readonly errors: Readonly<Record<string, string>>;
}

export interface InquirySubmissionResponse {
  readonly success: boolean;
  readonly referenceCode?: string;
  readonly message: string;
  readonly errors?: Readonly<Record<string, string>>;
}
