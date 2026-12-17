'use client';

import type { AboutSection as AboutSectionData } from '@/domain/entities/Property';

interface AboutSectionProps {
  about: AboutSectionData;
}

export function AboutSection({ about }: AboutSectionProps) {
  return (
    <section
      id="about"
      data-snap-section
      className="snap-section py-5 bg-espresso text-white border-top border-bottom"
      style={{ borderColor: 'rgba(255,255,255,0.08)' }}
    >
      <div className="container py-5">
        <div className="row g-5 align-items-center">
          <div className="col-lg-5">
            <p
              className="text-uppercase small mb-2 fw-semibold"
              style={{ letterSpacing: '0.22em', color: 'var(--accent-500)' }}
            >
              {about.eyebrow}
            </p>
            <h2 className="display-5 font-serif text-white mb-4" style={{ lineHeight: 1.15 }}>
              {about.title}
            </h2>
            <p className="fs-5 mb-3" style={{ color: 'var(--accent-200)', lineHeight: 1.6 }}>
              {about.lead}
            </p>
            <p className="text-white-50 mb-0" style={{ lineHeight: 1.75 }}>
              {about.description}
            </p>
          </div>

          <div className="col-lg-7">
            <div className="row g-4">
              {about.pillars.map((pillar, index) => (
                <div key={pillar.title} className="col-md-12">
                  <div
                    className="p-4 rounded-1"
                    style={{
                      backgroundColor: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.1)',
                    }}
                  >
                    <div className="d-flex align-items-start gap-3">
                      <span
                        className="font-serif fs-3 fw-semibold"
                        style={{ color: 'var(--accent-500)', lineHeight: 1 }}
                      >
                        0{index + 1}
                      </span>
                      <div>
                        <h3 className="h5 font-serif text-white mb-2">{pillar.title}</h3>
                        <p className="small text-white-50 mb-0" style={{ lineHeight: 1.65 }}>
                          {pillar.text}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
