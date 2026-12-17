'use client';

import type { PropertyOverview } from '@/domain/entities/Property';

interface ContactFooterSectionProps {
  overview: PropertyOverview;
}

export function ContactFooterSection({ overview }: ContactFooterSectionProps) {
  const { contactInfo } = overview;

  return (
    <div id="contact" data-snap-section className="snap-section justify-content-between bg-surface-warm">
      <section className="py-5 my-auto border-top border-hairline">
        <div className="container py-4 py-lg-5">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6">
              <p
                className="text-uppercase text-accent small mb-2 fw-semibold"
                style={{ letterSpacing: '0.2em' }}
              >
                Doğrudan İletişim
              </p>
              <h2 className="display-5 font-serif mb-4" style={{ lineHeight: 1.15 }}>
                Projemizi Yerinde İncelemek İçin Bizi Arayın
              </h2>
              <p className="text-muted-stone fs-5 mb-4" style={{ lineHeight: 1.65 }}>
                E-posta veya form beklemeden doğrudan proje yetkilimize ulaşabilir, yerinde sunum
                ve teknik detaylar için hemen görüşebilirsiniz.
              </p>

              <div className="d-flex flex-wrap gap-3">
                <a
                  href={contactInfo.phoneHref}
                  className="btn btn-accent px-4 py-3 text-uppercase small fw-semibold"
                  style={{ letterSpacing: '0.12em' }}
                >
                  Hemen Ara: {contactInfo.phoneDisplay}
                </a>
                <a
                  href={contactInfo.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-primary px-4 py-3 text-uppercase small fw-semibold"
                  style={{ letterSpacing: '0.12em' }}
                >
                  WhatsApp İle Yaz
                </a>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="arch-card p-4 p-lg-5">
                <div className="border-bottom border-hairline pb-4 mb-4">
                  <span
                    className="small text-uppercase text-accent d-block fw-semibold mb-1"
                    style={{ letterSpacing: '0.12em' }}
                  >
                    Telefon Hattı
                  </span>
                  <a
                    href={contactInfo.phoneHref}
                    className="font-serif display-6 text-dark text-decoration-none"
                  >
                    {contactInfo.phoneDisplay}
                  </a>
                  <p className="small text-muted-stone mb-0 mt-1">{contactInfo.workingHours}</p>
                </div>

                <div>
                  <span
                    className="small text-uppercase text-accent d-block fw-semibold mb-1"
                    style={{ letterSpacing: '0.12em' }}
                  >
                    Adres
                  </span>
                  <p className="fs-5 text-dark mb-0 fw-medium">{contactInfo.address}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-espresso text-white py-4">
        <div className="container">
          <div
            className="row g-3 align-items-center border-bottom pb-3 mb-3"
            style={{ borderColor: 'rgba(255,255,255,0.12)' }}
          >
            <div className="col-md-6">
              <div className="font-serif fs-4 mb-1" style={{ letterSpacing: '0.08em' }}>
                {overview.brandName}
              </div>
              <p className="small text-white-50 mb-0">{contactInfo.address}</p>
            </div>
            <div className="col-md-6 text-md-end small text-white-50">
              <div>Tel: {contactInfo.phoneDisplay}</div>
              <div>{contactInfo.workingHours}</div>
            </div>
          </div>
          <div className="d-flex flex-wrap justify-content-between small text-white-50">
            <span>
              &copy; {new Date().getFullYear()} {overview.brandName}. Tüm hakları saklıdır.
            </span>
            <span>Güvenli &amp; Modern Yaşam Alanları</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
