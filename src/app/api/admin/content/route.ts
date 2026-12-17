import { NextRequest, NextResponse } from 'next/server';
import type { PropertyOverview } from '@/domain/entities/Property';
import { FilePropertyRepository } from '@/infrastructure/repositories/FilePropertyRepository';
import { isAdminAuthenticated } from '@/infrastructure/security/AdminAuth';
import { SecuritySanitizer } from '@/infrastructure/security/SecuritySanitizer';

const repository = new FilePropertyRepository();
const sanitizer = new SecuritySanitizer();

function sanitizeOverview(raw: PropertyOverview): PropertyOverview {
  return {
    ...raw,
    brandName: sanitizer.sanitizeText(raw.brandName, 80),
    projectName: sanitizer.sanitizeText(raw.projectName, 120),
    tagline: sanitizer.sanitizeText(raw.tagline, 160),
    heroHeadline: sanitizer.sanitizeText(raw.heroHeadline, 200),
    heroSubheadline: sanitizer.sanitizeText(raw.heroSubheadline, 400),
    parcelInfo: {
      ada: sanitizer.sanitizeText(raw.parcelInfo.ada, 40),
      parsel: sanitizer.sanitizeText(raw.parcelInfo.parsel, 40),
      address: sanitizer.sanitizeText(raw.parcelInfo.address, 200),
      architects: sanitizer.sanitizeText(raw.parcelInfo.architects, 140),
    },
    contactInfo: {
      address: sanitizer.sanitizeText(raw.contactInfo.address, 200),
      phoneDisplay: sanitizer.sanitizeText(raw.contactInfo.phoneDisplay, 32),
      phoneHref: sanitizer.sanitizeText(raw.contactInfo.phoneHref, 40),
      whatsappHref: sanitizer.sanitizeText(raw.contactInfo.whatsappHref, 80),
      workingHours: sanitizer.sanitizeText(raw.contactInfo.workingHours, 120),
    },
    about: {
      eyebrow: sanitizer.sanitizeText(raw.about.eyebrow, 60),
      title: sanitizer.sanitizeText(raw.about.title, 180),
      lead: sanitizer.sanitizeText(raw.about.lead, 400),
      description: sanitizer.sanitizeText(raw.about.description, 1000),
      pillars: raw.about.pillars.map((p) => ({
        title: sanitizer.sanitizeText(p.title, 100),
        text: sanitizer.sanitizeText(p.text, 300),
      })),
    },
    heroSlides: raw.heroSlides.map((s) => ({
      id: sanitizer.sanitizeText(s.id, 40),
      imageSrc: sanitizer.sanitizeText(s.imageSrc, 200),
      imageAlt: sanitizer.sanitizeText(s.imageAlt, 160),
      caption: sanitizer.sanitizeText(s.caption, 160),
    })),
    features: raw.features.map((f) => ({
      id: sanitizer.sanitizeText(f.id, 40),
      step: sanitizer.sanitizeText(f.step, 10),
      title: sanitizer.sanitizeText(f.title, 100),
      description: sanitizer.sanitizeText(f.description, 400),
    })),
    gallery: raw.gallery.map((g) => ({
      id: sanitizer.sanitizeText(g.id, 40),
      title: sanitizer.sanitizeText(g.title, 100),
      category: sanitizer.sanitizeText(g.category, 60),
      imageSrc: sanitizer.sanitizeText(g.imageSrc, 200),
      imageAlt: sanitizer.sanitizeText(g.imageAlt, 160),
      description: sanitizer.sanitizeText(g.description, 400),
    })),
    faqs: raw.faqs.map((q) => ({
      id: sanitizer.sanitizeText(q.id, 40),
      question: sanitizer.sanitizeText(q.question, 240),
      answer: sanitizer.sanitizeText(q.answer, 800),
    })),
  };
}

export async function GET() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ success: false, message: 'Yetkisiz erişim.' }, { status: 401 });
  }
  return NextResponse.json({ success: true, data: repository.getOverview() });
}

export async function PUT(request: NextRequest) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ success: false, message: 'Yetkisiz erişim.' }, { status: 401 });
  }

  const origin = request.headers.get('origin');
  const host = request.headers.get('host');
  if (origin && host && new URL(origin).host !== host) {
    return NextResponse.json({ success: false, message: 'Geçersiz kaynak.' }, { status: 403 });
  }

  try {
    const body = (await request.json()) as PropertyOverview;
    const sanitized = sanitizeOverview(body);
    await repository.saveOverview(sanitized);
    return NextResponse.json({
      success: true,
      message: 'Tüm değişiklikler kaydedildi ve yayına alındı.',
      data: sanitized,
    });
  } catch {
    return NextResponse.json(
      { success: false, message: 'İçerik kaydedilirken bir hata oluştu.' },
      { status: 500 }
    );
  }
}
