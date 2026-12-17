export interface ISecuritySanitizer {
  sanitizeText(input: string, maxLength?: number): string;
  isValidEmail(email: string): boolean;
  isValidPhone(phone: string): boolean;
  containsDangerousPayload(input: string): boolean;
}
