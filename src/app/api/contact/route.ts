import { NextRequest, NextResponse } from 'next/server';
import { InquiryService } from '@/application/services/InquiryService';
import { RateLimiter } from '@/infrastructure/security/RateLimiter';
import { SecuritySanitizer } from '@/infrastructure/security/SecuritySanitizer';

const sanitizer = new SecuritySanitizer();
const inquiryService = new InquiryService(sanitizer);
const rateLimiter = new RateLimiter(5, 60_000);

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0]?.trim() || 'unknown';
  }
  return request.headers.get('x-real-ip') || 'unknown';
}

export async function POST(request: NextRequest) {
  try {
    // 1. Content-Type validation
    const contentType = request.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return NextResponse.json(
        { success: false, message: 'Geçersiz istek formatı.' },
        { status: 415 }
      );
    }

    // 2. Origin / CSRF mitigation check
    const origin = request.headers.get('origin');
    const host = request.headers.get('host');
    if (origin && host) {
      const originHost = new URL(origin).host;
      if (originHost !== host) {
        return NextResponse.json(
          { success: false, message: 'Yetkisiz kaynak erişimi engellendi.' },
          { status: 403 }
        );
      }
    }

    // 3. Rate limiting
    const ip = getClientIp(request);
    const rate = rateLimiter.check(ip);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          success: false,
          message: 'Çok fazla istek gönderildi. Lütfen bir dakika sonra tekrar deneyiniz.',
        },
        {
          status: 429,
          headers: {
            'Retry-After': String(Math.ceil(rate.retryAfterMs / 1000)),
          },
        }
      );
    }

    // 4. Parse & validate payload
    const body = await request.json();
    const result = inquiryService.validateAndSanitize(body);

    if (!result.isValid || !result.sanitized) {
      return NextResponse.json(
        {
          success: false,
          message: 'Lütfen form alanlarını kontrol ediniz.',
          errors: result.errors,
        },
        { status: 400 }
      );
    }

    const referenceCode = inquiryService.generateReferenceCode();

    return NextResponse.json(
      {
        success: true,
        referenceCode,
        message: 'Talebiniz güvenle alınmıştır. Taha Proje ekibimiz en kısa sürede sizinle iletişime geçecektir.',
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: 'İstek işlenirken beklenmeyen bir hata oluştu.',
      },
      { status: 500 }
    );
  }
}
