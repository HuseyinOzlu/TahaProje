'use client';

import { useState } from 'react';
import type { GalleryItem } from '@/domain/entities/Property';

interface GallerySectionProps {
  items: readonly GalleryItem[];
}

export function GallerySection({ items }: GallerySectionProps) {
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  return (
    <section
      id="gallery"
      data-snap-section
      className="snap-section py-5 bg-surface-warm border-top border-hairline"
    >
      <div className="container py-4 py-lg-5">
        <div className="row mb-5 align-items-end">
          <div className="col-lg-6">
            <p
              className="text-uppercase text-accent small mb-2 fw-semibold"
              style={{ letterSpacing: '0.2em' }}
            >
              Görsel Seçki
            </p>
            <h2 className="display-6 font-serif mb-0">
              Dış Cephe, Vaziyet ve Teknik Paftalar
            </h2>
          </div>
          <div className="col-lg-6">
            <p className="text-muted-stone mb-0">
              Görsellerin üzerine tıklayarak yüksek çözünürlüklü mimari detayları inceleyebilirsiniz.
            </p>
          </div>
        </div>

        <div className="row g-4">
          {items.map((item) => (
            <div key={item.id} className="col-md-6">
              <article
                className="arch-card p-3 h-100"
                style={{ cursor: 'pointer' }}
                onClick={() => setActiveItem(item)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveItem(item);
                  }
                }}
              >
                <div className="gallery-img-wrap mb-3" style={{ aspectRatio: '16 / 10' }}>
                  <img
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    className="w-100 h-100 object-fit-cover"
                  />
                </div>
                <div className="d-flex justify-content-between align-items-baseline mb-1">
                  <h3 className="h5 font-serif mb-0">{item.title}</h3>
                  <span
                    className="small text-uppercase text-accent fw-semibold"
                    style={{ letterSpacing: '0.12em', fontSize: '0.7rem' }}
                  >
                    {item.category}
                  </span>
                </div>
                <p className="small text-muted-stone mb-0">{item.description}</p>
              </article>
            </div>
          ))}
        </div>
      </div>

      {activeItem && (
        <div
          className="modal d-block"
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          style={{ backgroundColor: 'rgba(15, 11, 11, 0.88)' }}
          onClick={() => setActiveItem(null)}
        >
          <div
            className="modal-dialog modal-xl modal-dialog-centered"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-content bg-dominant border-0 rounded-1 overflow-hidden">
              <div className="modal-header border-hairline">
                <div>
                  <span className="small text-uppercase text-accent d-block fw-semibold">
                    {activeItem.category}
                  </span>
                  <h5 className="modal-title font-serif mb-0">{activeItem.title}</h5>
                </div>
                <button
                  type="button"
                  className="btn-close"
                  aria-label="Kapat"
                  onClick={() => setActiveItem(null)}
                />
              </div>
              <div className="modal-body p-2 bg-dark text-center">
                <img
                  src={activeItem.imageSrc}
                  alt={activeItem.imageAlt}
                  className="img-fluid"
                  style={{ maxHeight: '76vh' }}
                />
              </div>
              <div className="modal-footer border-hairline justify-content-start">
                <p className="small text-muted-stone mb-0">{activeItem.description}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
