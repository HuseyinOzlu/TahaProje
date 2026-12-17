export interface SmoothScrollConfig {
  readonly durationMs: number;
  readonly edgeTolerancePx: number;
  readonly minWheelDelta: number;
}

export const DEFAULT_SMOOTH_SCROLL_CONFIG: SmoothScrollConfig = {
  durationMs: 850,
  edgeTolerancePx: 12,
  minWheelDelta: 4,
};

export function clampScrollTarget(target: number, maxScroll: number): number {
  if (!Number.isFinite(target) || !Number.isFinite(maxScroll)) {
    return 0;
  }
  return Math.min(Math.max(target, 0), Math.max(0, maxScroll));
}

export function easeInOutCubic(t: number): number {
  const clamped = Math.min(Math.max(t, 0), 1);
  return clamped < 0.5
    ? 4 * clamped * clamped * clamped
    : 1 - Math.pow(-2 * clamped + 2, 3) / 2;
}

export function findCurrentSectionIndex(
  sectionTops: readonly number[],
  currentScrollY: number,
  tolerance = 40
): number {
  if (sectionTops.length === 0) return 0;

  let activeIndex = 0;
  for (let i = 0; i < sectionTops.length; i += 1) {
    const top = sectionTops[i] ?? 0;
    if (currentScrollY + tolerance >= top) {
      activeIndex = i;
    }
  }
  return activeIndex;
}

export function findNextSectionIndex(
  currentIndex: number,
  direction: 1 | -1,
  totalSections: number
): number {
  if (totalSections <= 0) return 0;
  return Math.min(Math.max(currentIndex + direction, 0), totalSections - 1);
}
