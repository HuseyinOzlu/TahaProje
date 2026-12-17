'use client';

import type { ArchitecturalFeature } from '@/domain/entities/Property';

interface FeaturesSectionProps {
  features: readonly ArchitecturalFeature[];
}

export function FeaturesSection({ features }: FeaturesSectionProps) {
  return (
    <section
      id="features"
      data-snap-section
      className="snap-section py-5 bg-surface-warm border-top border-bottom border-hairline"
    >
      <div className="container py-4 py-lg-5">
        <div className="row mb-5 align-items-end">
          <div className="col-lg-6">
            <p
              className="text-uppercase text-accent small mb-2 fw-semibold"
              style={{ letterSpacing: '0.2em' }}
            >
              Yapısal Standartlar
            </p>
            <h2 className="display-6 font-serif mb-0">
              Her Katta Ölçülü Zarafet ve Mühendislik Kalitesi
            </h2>
          </div>
          <div className="col-lg-6">
            <p className="text-muted-stone mb-0">
              Doğal taş cepheden akustik doğrama sistemlerine kadar tüm yapı bileşenleri uzun ömürlü
              ve konforlu bir yaşam için seçildi.
            </p>
          </div>
        </div>

        <div className="row g-4">
          {features.map((feature) => (
            <div key={feature.id} className="col-md-6 col-lg-3">
              <article className="arch-card p-4 h-100 d-flex flex-column justify-content-between">
                <div>
                  <span
                    className="d-inline-block font-serif fs-3 text-accent mb-3 fw-semibold"
                    style={{ borderBottom: '2px solid var(--accent-200)', paddingBottom: '0.25rem' }}
                  >
                    {feature.step}
                  </span>
                  <h3 className="h5 font-serif mb-3">{feature.title}</h3>
                  <p className="small text-muted-stone mb-0" style={{ lineHeight: 1.65 }}>
                    {feature.description}
                  </p>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
