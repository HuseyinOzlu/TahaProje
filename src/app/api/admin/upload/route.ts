import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/infrastructure/security/AdminAuth';

const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5MB
const ALLOWED_MIME_EXTENSIONS: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
};

function hasValidImageMagicBytes(buffer: Buffer, mime: string): boolean {
  if (buffer.length < 12) return false;
  if (mime === 'image/jpeg') {
    return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }
  if (mime === 'image/png') {
    return (
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47
    );
  }
  if (mime === 'image/webp') {
    return (
      buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
      buffer.subarray(8, 12).toString('ascii') === 'WEBP'
    );
  }
  return false;
}

export async function POST(request: NextRequest) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ success: false, message: 'Yetkisiz erişim.' }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get('file');

    if (!(file instanceof File)) {
      return NextResponse.json(
        { success: false, message: 'Lütfen geçerli bir görsel dosyası seçiniz.' },
        { status: 400 }
      );
    }

    const ext = ALLOWED_MIME_EXTENSIONS[file.type];
    if (!ext) {
      return NextResponse.json(
        { success: false, message: 'Sadece JPG, PNG veya WebP görselleri yüklenebilir.' },
        { status: 400 }
      );
    }

    if (file.size <= 0 || file.size > MAX_FILE_BYTES) {
      return NextResponse.json(
        { success: false, message: 'Dosya boyutu 5 MB’dan küçük olmalıdır.' },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    if (!hasValidImageMagicBytes(buffer, file.type)) {
      return NextResponse.json(
        { success: false, message: 'Dosya içeriği geçerli bir görsel formatıyla eşleşmiyor.' },
        { status: 400 }
      );
    }

    const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
    await fs.promises.mkdir(uploadsDir, { recursive: true });

    const safeFileName = `taha-${Date.now()}-${crypto.randomBytes(4).toString('hex')}${ext}`;
    await fs.promises.writeFile(path.join(uploadsDir, safeFileName), buffer);

    return NextResponse.json(
      {
        success: true,
        url: `/uploads/${safeFileName}`,
        message: 'Görsel başarıyla yüklendi.',
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { success: false, message: 'Görsel yüklenirken bir hata oluştu.' },
      { status: 500 }
    );
  }
}
