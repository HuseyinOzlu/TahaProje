'use client';

import { useEffect, useState } from 'react';
import type { HeroSlide } from '@/domain/entities/Property';

interface HeroSectionProps {
  projectName: string;
  headline: string;
  subheadline: string;
  slides: readonly HeroSlide[];
  onExplore: () => void;
}

export function HeroSection({
  projectName,
  headline,
  subheadline,
  slides,
  onExplore,
}: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  const activeSlide = slides[activeIndex] ?? slides[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <section
      id="hero"
      data-snap-section
      className="hero-section d-flex flex-column justify-content-between"
    >
      {/* Rotating / crossfading background images */}
      {slides.map((slide, idx) => (
        <div
          key={slide.id}
          className={`hero-bg-layer ${idx === activeIndex ? 'active' : ''}`}
          aria-hidden={idx !== activeIndex}
        >
          <img
            src={slide.imageSrc}
            alt={slide.imageAlt}
            className="w-100 h-100 object-fit-cover"
          />
        </div>
      ))}

      {/* Dark gradient scrim for contrast */}
      <div className="hero-scrim" aria-hidden="true" />

      {/* Main foreground content */}
      <div className="container hero-content d-flex flex-column justify-content-between py-5">
        <div className="pt-5 mt-4" />

        <div className="row align-items-end py-5">
          <div className="col-lg-8 hero-title-drift">
            <p
              className="text-uppercase mb-3 small fw-semibold"
              style={{ letterSpacing: '0.24em', color: 'var(--accent-200)' }}
            >
              {projectName}
            </p>
            <h1
              className="display-3 font-serif text-white mb-4"
              style={{ lineHeight: 1.08, fontWeight: 400 }}
            >
              {headline}
            </h1>
            <p className="lead text-white-50 mb-4 col-lg-9" style={{ fontSize: '1.08rem' }}>
              {subheadline}
            </p>
            <div className="d-flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onExplore}
                className="btn btn-accent px-4 py-3 text-uppercase small fw-semibold"
                style={{ letterSpacing: '0.14em' }}
              >
                Projeyi Keşfet
              </button>
            </div>
          </div>
        </div>

        {/* Bottom slide controls */}
        <div
          className="d-flex flex-wrap align-items-center justify-content-between gap-3 border-top pt-3"
          style={{ borderColor: 'rgba(255,255,255,0.2)' }}
        >
          <div className="d-flex align-items-center gap-3">
            <span className="text-white small font-serif fs-5">
              0{activeIndex + 1}
            </span>
            <span className="text-white-50 small">/ 0{slides.length}</span>
            <span className="text-white-50 small d-none d-sm-inline ms-2">
              {activeSlide?.caption}
            </span>
          </div>

          <div className="d-flex align-items-center gap-2">
            {slides.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Slayt ${idx + 1}: ${slide.caption}`}
                className="btn p-0 border-0"
                style={{
                  width: idx === activeIndex ? '34px' : '12px',
                  height: '2px',
                  backgroundColor:
                    idx === activeIndex ? 'var(--accent-500)' : 'rgba(255,255,255,0.35)',
                  transition: 'width 0.4s ease, background-color 0.4s ease',
                }}
              />
            ))}
            <div className="ms-3 d-flex gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Önceki görsel"
                className="btn btn-sm btn-outline-light px-2 py-1"
              >
                &larr;
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Sonraki görsel"
                className="btn btn-sm btn-outline-light px-2 py-1"
              >
                &rarr;
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
