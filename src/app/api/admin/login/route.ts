import { NextRequest, NextResponse } from 'next/server';
import {
  ADMIN_COOKIE_NAME,
  createSessionToken,
  verifyAdminCredentials,
} from '@/infrastructure/security/AdminAuth';
import { RateLimiter } from '@/infrastructure/security/RateLimiter';

const loginLimiter = new RateLimiter(5, 60_000);

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0]?.trim() || 'unknown';
  }
  return request.headers.get('x-real-ip') || 'unknown';
}

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request);
    const rate = loginLimiter.check(ip);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          success: false,
          message: 'Çok fazla hatalı giriş denemesi. Lütfen 1 dakika bekleyiniz.',
        },
        { status: 429 }
      );
    }

    const body = (await request.json()) as { username?: string; password?: string };
    const username = typeof body.username === 'string' ? body.username : '';
    const password = typeof body.password === 'string' ? body.password : '';

    if (!verifyAdminCredentials(username, password)) {
      return NextResponse.json(
        { success: false, message: 'Kullanıcı adı veya şifre hatalı.' },
        { status: 401 }
      );
    }

    const token = createSessionToken(username.trim());
    const response = NextResponse.json({ success: true, message: 'Giriş başarılı.' });

    response.cookies.set({
      name: ADMIN_COOKIE_NAME,
      value: token,
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 8,
    });

    return response;
  } catch {
    return NextResponse.json(
      { success: false, message: 'Giriş işlemi sırasında bir hata oluştu.' },
      { status: 400 }
    );
  }
}
