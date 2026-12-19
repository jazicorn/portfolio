import { describe, expect, it } from 'vite-plus/test';
import {
  HERO_STAGE_CONFIG,
  computeBreathOffset,
  computeTargetTilt,
  dampValue,
  normalizePointerToStage,
} from './heroStageMath';

describe('normalizePointerToStage', () => {
  it('maps viewport corners and center into clamped [-1, 1] coordinates', () => {
    expect(normalizePointerToStage(500, 400, 1000, 800)).toEqual({ x: 0, y: 0 });
    expect(normalizePointerToStage(1000, 0, 1000, 800)).toEqual({ x: 1, y: 1 });
    expect(normalizePointerToStage(0, 800, 1000, 800)).toEqual({ x: -1, y: -1 });
    expect(normalizePointerToStage(2500, -100, 1000, 800)).toEqual({ x: 1, y: 1 });
  });

  it('returns origin safely when viewport dimensions or coordinates are invalid', () => {
    expect(normalizePointerToStage(100, 100, 0, 800)).toEqual({ x: 0, y: 0 });
    expect(normalizePointerToStage(Number.NaN, 100, 1000, 800)).toEqual({ x: 0, y: 0 });
  });
});

describe('computeTargetTilt', () => {
  it('scales tilt angles symmetrically within maxTiltRad', () => {
    const tilt = computeTargetTilt({ x: 0.5, y: -1 }, 0.2);

    expect(tilt.rotationX).toBeCloseTo(0.2);
    expect(tilt.rotationY).toBeCloseTo(0.1);
  });
});

describe('dampValue', () => {
  it('moves monotonically toward target and clamps large frame deltas', () => {
    const step = dampValue(0, 1, 6, 0.016);
    const largeDelta = dampValue(0, 1, 6, 5.0, HERO_STAGE_CONFIG.maxDeltaSec);
    const clampedDelta = dampValue(
      0,
      1,
      6,
      HERO_STAGE_CONFIG.maxDeltaSec,
      HERO_STAGE_CONFIG.maxDeltaSec,
    );

    expect(step).toBeGreaterThan(0);
    expect(step).toBeLessThan(1);
    expect(largeDelta).toBeCloseTo(clampedDelta);
    expect(dampValue(0.4, 1, 6, 0)).toBe(0.4);
  });
});

describe('computeBreathOffset', () => {
  it('stays strictly bounded within [-amplitude, amplitude]', () => {
    const peak = computeBreathOffset(Math.PI / 2, 0.05, 1);
    const trough = computeBreathOffset((3 * Math.PI) / 2, 0.05, 1);

    expect(peak).toBeCloseTo(0.05);
    expect(trough).toBeCloseTo(-0.05);
    expect(computeBreathOffset(Number.NaN, 0.05, 1)).toBe(0);
  });
});
