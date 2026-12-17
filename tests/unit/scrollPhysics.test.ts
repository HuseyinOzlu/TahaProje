import { describe, expect, it } from 'vitest';
import {
  clampScrollTarget,
  easeInOutCubic,
  findCurrentSectionIndex,
  findNextSectionIndex,
} from '@/application/services/ScrollPhysics';

describe('ScrollPhysics', () => {
  it('clamps scroll targets within [0, maxScroll]', () => {
    expect(clampScrollTarget(-150, 2000)).toBe(0);
    expect(clampScrollTarget(2500, 2000)).toBe(2000);
    expect(clampScrollTarget(750, 2000)).toBe(750);
  });

  it('computes cubic ease-in-out curve boundaries and midpoint', () => {
    expect(easeInOutCubic(0)).toBe(0);
    expect(easeInOutCubic(0.5)).toBe(0.5);
    expect(easeInOutCubic(1)).toBe(1);
  });

  it('finds current and next section indices accurately for full-page snap', () => {
    const tops = [0, 900, 1800, 2700];
    expect(findCurrentSectionIndex(tops, 0)).toBe(0);
    expect(findCurrentSectionIndex(tops, 880)).toBe(1);
    expect(findCurrentSectionIndex(tops, 1850)).toBe(2);

    expect(findNextSectionIndex(0, 1, 4)).toBe(1);
    expect(findNextSectionIndex(0, -1, 4)).toBe(0);
    expect(findNextSectionIndex(3, 1, 4)).toBe(3);
    expect(findNextSectionIndex(2, -1, 4)).toBe(1);
  });
});
