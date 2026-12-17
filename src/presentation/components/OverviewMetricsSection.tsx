'use client';

import type { ArchitecturalMetric, PropertyOverview } from '@/domain/entities/Property';

interface OverviewMetricsSectionProps {
  overview: PropertyOverview;
  metrics: readonly ArchitecturalMetric[];
  onNavigateFloorPlans: () => void;
  onNavigateContact: () => void;
}

export function OverviewMetricsSection({
  overview,
  metrics,
  onNavigateFloorPlans,
  onNavigateContact,
}: OverviewMetricsSectionProps) {
  return (
    <section id="overview" data-snap-section className="snap-section py-5 bg-dominant">
      <div className="container py-4 py-lg-5">
        {/* Asymmetric editorial header */}
        <div className="row g-4 align-items-start mb-5 pb-4 border-bottom border-hairline">
          <div className="col-lg-5">
            <p
              className="text-uppercase text-accent small mb-2 fw-semibold"
              style={{ letterSpacing: '0.2em' }}
            >
              Mimari Yaklaşım &amp; Konum
            </p>
            <h2 className="display-5 font-serif mb-0" style={{ lineHeight: 1.15 }}>
              {overview.tagline}
            </h2>
          </div>

          <div className="col-lg-7">
            <p className="text-muted-stone fs-5 mb-4" style={{ lineHeight: 1.65 }}>
              {overview.parcelInfo.address} lokasyonunda konumlanan {overview.projectName}; doğal
              bazalt taş cepheyi sıcak iç mekan ışığıyla dengeleyen butik bir yaşam yapısıdır.
            </p>
            <div className="d-flex flex-wrap gap-3 align-items-center">
              <button
                type="button"
                onClick={onNavigateFloorPlans}
                className="btn btn-accent text-uppercase small fw-semibold"
                style={{ letterSpacing: '0.12em' }}
              >
                Kat Planlarını İncele
              </button>
              <button
                type="button"
                onClick={onNavigateContact}
                className="btn btn-outline-primary text-uppercase small"
                style={{ letterSpacing: '0.12em' }}
              >
                İletişim Bilgileri
              </button>
            </div>
          </div>
        </div>

        {/* 4-column architectural metrics */}
        <div className="row g-4 mb-5 pb-4">
          {metrics.map((metric) => (
            <div key={metric.id} className="col-6 col-lg-3">
              <div className="border-start border-hairline ps-3 h-100">
                <div className="display-6 font-serif text-dark mb-1">{metric.value}</div>
                <div
                  className="fw-semibold small text-uppercase text-accent mb-1"
                  style={{ letterSpacing: '0.08em' }}
                >
                  {metric.label}
                </div>
                <p className="small text-muted-stone mb-0">{metric.detail}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Dual architectural image showcase */}
        <div className="row g-4 align-items-center">
          <div className="col-md-5">
            <div className="arch-card p-2">
              <div className="gallery-img-wrap" style={{ aspectRatio: '4 / 5' }}>
                <img
                  src="/images/ev.jpeg"
                  alt="Taha Proje ön cephe akşam aydınlatması"
                  className="w-100 h-100 object-fit-cover"
                />
              </div>
              <div className="pt-2 px-1 d-flex justify-content-between small text-muted-stone">
                <span>Dış Cephe &amp; Giriş</span>
                <span>No:26</span>
              </div>
            </div>
          </div>

          <div className="col-md-7">
            <div className="arch-card p-2">
              <div className="gallery-img-wrap" style={{ aspectRatio: '16 / 10' }}>
                <img
                  src="/images/ustten-gorunus.jpeg"
                  alt="Taha Proje vaziyet ve kat planı"
                  className="w-100 h-100 object-fit-cover"
                />
              </div>
              <div className="pt-2 px-1 d-flex justify-content-between small text-muted-stone">
                <span>Köşe Parsel Vaziyet &amp; Kat Yerleşimi</span>
                <span>210.00 m² Kat Alanı</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
