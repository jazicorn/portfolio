import { describe, expect, it } from 'vite-plus/test';
import {
  computeArchitectureStackLayout,
  computeAstroidContourPoints,
  computeRibbonSlidePose,
  normalizeRibbonDragOffset,
} from './threeStages';

describe('computeAstroidContourPoints', () => {
  it('produces symmetric 4-point star vertices bounded by radius', () => {
    const points = computeAstroidContourPoints(64, 1.5);

    expect(points).toHaveLength(64);
    expect(points[0]?.x).toBeCloseTo(1.5, 5);
    expect(points[0]?.y).toBeCloseTo(0, 5);
    expect(points[16]?.x).toBeCloseTo(0, 5);
    expect(points[16]?.y).toBeCloseTo(1.5, 5);
    expect(points[32]?.x).toBeCloseTo(-1.5, 5);
    expect(points[48]?.y).toBeCloseTo(-1.5, 5);
  });

  it('enforces minimum segment count for degenerate inputs', () => {
    const points = computeAstroidContourPoints(4, 1);
    expect(points.length).toBeGreaterThanOrEqual(16);
  });
});

describe('computeArchitectureStackLayout', () => {
  it('returns an empty list when count is zero or negative', () => {
    expect(computeArchitectureStackLayout(0, 0)).toEqual([]);
    expect(computeArchitectureStackLayout(-2, 0)).toEqual([]);
  });

  it('orders layers top-to-bottom and elevates the active layer forward', () => {
    const layout = computeArchitectureStackLayout(4, 2);

    expect(layout).toHaveLength(4);
    expect(layout[0]!.y).toBeGreaterThan(layout[1]!.y);
    expect(layout[1]!.y).toBeGreaterThan(layout[2]!.y);
    expect(layout[2]!.y).toBeGreaterThan(layout[3]!.y);
    expect(layout[2]!.isActive).toBe(true);
    expect(layout[2]!.z).toBeGreaterThan(0);
    expect(layout[2]!.scale).toBeGreaterThan(1);
    expect(layout[0]!.z).toBe(0);
  });

  it('clamps out-of-range active indices cleanly', () => {
    const layout = computeArchitectureStackLayout(3, 99);
    expect(layout[2]!.isActive).toBe(true);
    expect(layout[0]!.isActive).toBe(false);
  });
});

describe('computeRibbonSlidePose', () => {
  it('centers the active slide at the front of the arc with full scale and opacity', () => {
    const pose = computeRibbonSlidePose(1, 1, 4, 0);

    expect(pose.x).toBe(0);
    expect(pose.z).toBeCloseTo(0, 5);
    expect(pose.rotationY).toBeCloseTo(0, 5);
    expect(pose.scale).toBe(1);
    expect(pose.opacity).toBe(1);
    expect(pose.isVisible).toBe(true);
  });

  it('recedes and tilts flanking slides symmetrically while culling distant slides', () => {
    const left = computeRibbonSlidePose(0, 1, 5, 0);
    const right = computeRibbonSlidePose(2, 1, 5, 0);
    const far = computeRibbonSlidePose(4, 1, 5, 0);

    expect(left.x).toBeLessThan(0);
    expect(right.x).toBeGreaterThan(0);
    expect(left.z).toBeLessThan(0);
    expect(left.z).toBeCloseTo(right.z, 5);
    expect(left.rotationY).toBeCloseTo(-right.rotationY, 5);
    expect(far.isVisible).toBe(false);
  });

  it('normalizes pointer drag offsets safely into -1..1 range', () => {
    expect(normalizeRibbonDragOffset(200, 800)).toBeCloseTo(0.25, 5);
    expect(normalizeRibbonDragOffset(-2000, 800)).toBe(-1);
    expect(normalizeRibbonDragOffset(100, 0)).toBe(0);
  });
});
