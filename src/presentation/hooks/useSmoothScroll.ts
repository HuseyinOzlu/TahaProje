'use client';

import { useEffect, useCallback, useRef } from 'react';
import {
  DEFAULT_SMOOTH_SCROLL_CONFIG,
  easeInOutCubic,
  findCurrentSectionIndex,
  findNextSectionIndex,
} from '@/application/services/ScrollPhysics';

export function useSmoothScroll() {
  const isAnimatingRef = useRef(false);
  const rafIdRef = useRef<number | null>(null);

  const animateToY = useCallback((targetY: number) => {
    if (typeof window === 'undefined') return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      window.scrollTo(0, targetY);
      return;
    }

    if (rafIdRef.current !== null) {
      window.cancelAnimationFrame(rafIdRef.current);
    }

    const startY = window.scrollY;
    const distance = targetY - startY;
    if (Math.abs(distance) < 2) {
      window.scrollTo(0, targetY);
      isAnimatingRef.current = false;
      return;
    }

    const startTime = performance.now();
    isAnimatingRef.current = true;

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / DEFAULT_SMOOTH_SCROLL_CONFIG.durationMs, 1);
      const eased = easeInOutCubic(progress);

      window.scrollTo(0, startY + distance * eased);

      if (progress < 1) {
        rafIdRef.current = window.requestAnimationFrame(step);
      } else {
        window.scrollTo(0, targetY);
        isAnimatingRef.current = false;
        rafIdRef.current = null;
      }
    };

    rafIdRef.current = window.requestAnimationFrame(step);
  }, []);

  const scrollToSection = useCallback(
    (sectionId: string) => {
      const element = document.getElementById(sectionId);
      if (!element) return;
      const targetY = element.getBoundingClientRect().top + window.scrollY;
      animateToY(targetY);
    },
    [animateToY]
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleWheel = (event: WheelEvent) => {
      if (event.ctrlKey) return;

      // Do not hijack wheel inside open modals
      if (document.querySelector('.modal.d-block')) return;

      if (Math.abs(event.deltaY) < DEFAULT_SMOOTH_SCROLL_CONFIG.minWheelDelta) return;

      const sections = Array.from(
        document.querySelectorAll<HTMLElement>('[data-snap-section]')
      );
      if (sections.length === 0) return;

      const sectionTops = sections.map(
        (el) => el.getBoundingClientRect().top + window.scrollY
      );
      const currentY = window.scrollY;
      const viewportH = window.innerHeight;
      const currentIndex = findCurrentSectionIndex(sectionTops, currentY);
      const currentSection = sections[currentIndex];
      if (!currentSection) return;

      const direction: 1 | -1 = event.deltaY > 0 ? 1 : -1;
      const sectionTop = sectionTops[currentIndex] ?? 0;
      const sectionBottom = sectionTop + currentSection.offsetHeight;
      const tol = DEFAULT_SMOOTH_SCROLL_CONFIG.edgeTolerancePx;

      // If current section is taller than viewport, let user scroll within it until reaching edge
      const isTallerThanViewport = currentSection.offsetHeight > viewportH + tol;
      if (isTallerThanViewport) {
        const atTopEdge = currentY <= sectionTop + tol;
        const atBottomEdge = currentY + viewportH >= sectionBottom - tol;

        if ((direction === 1 && !atBottomEdge) || (direction === -1 && !atTopEdge)) {
          return;
        }
      }

      const nextIndex = findNextSectionIndex(currentIndex, direction, sections.length);
      if (nextIndex === currentIndex && !isAnimatingRef.current) {
        return;
      }

      event.preventDefault();

      if (isAnimatingRef.current) return;

      const targetTop = sectionTops[nextIndex] ?? 0;
      animateToY(targetTop);
    };

    window.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      window.removeEventListener('wheel', handleWheel);
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [animateToY]);

  return { scrollToSection };
}
