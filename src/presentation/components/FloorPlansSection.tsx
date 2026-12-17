'use client';

import { useState } from 'react';
import type { FloorPlan } from '@/domain/entities/Property';

interface FloorPlansSectionProps {
  floorPlans: readonly FloorPlan[];
}

export function FloorPlansSection({ floorPlans }: FloorPlansSectionProps) {
  const [selectedId, setSelectedId] = useState<FloorPlan['id']>(floorPlans[0]?.id ?? 'd1');
  const [zoomedPlan, setZoomedPlan] = useState<FloorPlan | null>(null);

  const activePlan = floorPlans.find((plan) => plan.id === selectedId) ?? floorPlans[0];

  if (!activePlan) return null;

  return (
    <section id="floor-plans" data-snap-section className="snap-section py-5 bg-dominant">
      <div className="container py-4 py-lg-5">
        <div className="row mb-4 align-items-end">
          <div className="col-lg-6">
            <p
              className="text-uppercase text-accent small mb-2 fw-semibold"
              style={{ letterSpacing: '0.2em' }}
            >
              Kat Planları &amp; Metrekareler
            </p>
            <h2 className="display-6 font-serif mb-0">
              İhtiyacınıza Uygun Yaşam Planını İnceleyin
            </h2>
          </div>

          <div className="col-lg-6 d-flex justify-content-lg-end mt-3 mt-lg-0">
            <div className="btn-group" role="tablist" aria-label="Daire tipi seçimi">
              {floorPlans.map((plan) => {
                const isActive = plan.id === activePlan.id;
                return (
                  <button
                    key={plan.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedId(plan.id)}
                    className={`btn btn-sm px-3 py-2 text-uppercase ${
                      isActive ? 'btn-accent' : 'btn-outline-primary'
                    }`}
                    style={{ letterSpacing: '0.08em', fontSize: '0.75rem' }}
                  >
                    {plan.id === 'd1' ? 'D1 (2+1)' : plan.id === 'd2' ? 'D2 (2+1)' : '2. Kat & Çatı'}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="row g-4 align-items-stretch">
          <div className="col-lg-7">
            <div className="arch-card p-3 h-100 d-flex flex-column justify-content-between">
              <div
                className="gallery-img-wrap position-relative"
                style={{ cursor: 'zoom-in', aspectRatio: '16 / 11' }}
                onClick={() => setZoomedPlan(activePlan)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setZoomedPlan(activePlan);
                  }
                }}
                aria-label={`${activePlan.title} planını büyüt`}
              >
                <img
                  src={activePlan.imageSrc}
                  alt={activePlan.imageAlt}
                  className="w-100 h-100 object-fit-contain bg-white"
                />
              </div>
              <div className="d-flex justify-content-between align-items-center pt-3 px-1">
                <span className="small text-muted-stone">{activePlan.subtitle}</span>
                <button
                  type="button"
                  onClick={() => setZoomedPlan(activePlan)}
                  className="btn btn-link btn-sm text-accent text-decoration-none p-0 small fw-semibold"
                >
                  Planı Büyüt &rarr;
                </button>
              </div>
            </div>
          </div>

          <div className="col-lg-5">
            <div className="arch-card p-4 h-100 d-flex flex-column justify-content-between">
              <div>
                <div className="d-flex justify-content-between align-items-baseline border-bottom border-hairline pb-3 mb-3">
                  <div>
                    <span
                      className="small text-uppercase text-accent d-block fw-semibold"
                      style={{ letterSpacing: '0.12em' }}
                    >
                      {activePlan.layoutType}
                    </span>
                    <h3 className="h3 font-serif mb-0 mt-1">{activePlan.title}</h3>
                  </div>
                  <span className="font-serif fs-4 fw-semibold text-dark">
                    {activePlan.totalArea}
                  </span>
                </div>

                <ul className="list-unstyled mb-4 small text-muted-stone">
                  {activePlan.highlights.map((item) => (
                    <li key={item} className="mb-2 d-flex align-items-start gap-2">
                      <span className="text-accent" aria-hidden="true">&bull;</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <h4
                  className="small text-uppercase fw-semibold mb-3"
                  style={{ letterSpacing: '0.1em' }}
                >
                  Oda Dağılımı &amp; Özellikler
                </h4>
                <div className="table-responsive">
                  <table className="table table-sm table-borderless mb-0 small">
                    <tbody>
                      {activePlan.rooms.map((room) => (
                        <tr key={room.name} className="border-bottom border-hairline">
                          <td className="py-2 text-muted-stone">{room.name}</td>
                          <td className="py-2 text-end fw-medium text-dark">{room.area}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal for Floor Plan */}
      {zoomedPlan && (
        <div
          className="modal d-block"
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-label={zoomedPlan.title}
          style={{ backgroundColor: 'rgba(15, 11, 11, 0.88)' }}
          onClick={() => setZoomedPlan(null)}
        >
          <div
            className="modal-dialog modal-xl modal-dialog-centered"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-content bg-dominant border-0 rounded-1 overflow-hidden">
              <div className="modal-header border-hairline">
                <h5 className="modal-title font-serif">{zoomedPlan.title}</h5>
                <button
                  type="button"
                  className="btn-close"
                  aria-label="Kapat"
                  onClick={() => setZoomedPlan(null)}
                />
              </div>
              <div className="modal-body p-2 bg-white text-center">
                <img
                  src={zoomedPlan.imageSrc}
                  alt={zoomedPlan.imageAlt}
                  className="img-fluid"
                  style={{ maxHeight: '78vh' }}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
