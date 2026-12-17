'use client';

import { useState } from 'react';
import type { FaqItem } from '@/domain/entities/Property';

interface FaqSectionProps {
  faqs: readonly FaqItem[];
}

export function FaqSection({ faqs }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  return (
    <section
      id="faq"
      data-snap-section
      className="snap-section py-5 bg-dominant border-top border-hairline"
    >
      <div className="container py-4 py-lg-5">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="text-center mb-5">
              <p
                className="text-uppercase text-accent small mb-2 fw-semibold"
                style={{ letterSpacing: '0.2em' }}
              >
                Merak Edilenler
              </p>
              <h2 className="display-6 font-serif mb-0">Sıkça Sorulan Sorular</h2>
            </div>

            <div className="border-top border-hairline">
              {faqs.map((faq) => {
                const isOpen = openId === faq.id;
                return (
                  <div key={faq.id} className="border-bottom border-hairline py-3">
                    <button
                      type="button"
                      className="btn btn-link w-100 text-start text-decoration-none text-dark d-flex justify-content-between align-items-center px-0 py-2"
                      aria-expanded={isOpen}
                      onClick={() => setOpenId(isOpen ? null : faq.id)}
                    >
                      <span className="font-serif fs-5">{faq.question}</span>
                      <span className="fs-4 ms-3 text-accent" aria-hidden="true">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="pt-2 pb-3 text-muted-stone small" style={{ lineHeight: 1.7 }}>
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
