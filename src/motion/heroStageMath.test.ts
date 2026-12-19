import { describe, expect, it } from 'vite-plus/test';
import {
  HERO_EXPRESSION_SEQUENCE,
  HERO_STAGE_CONFIG,
  computeModelFitTransform,
  computeTargetTilt,
  dampValue,
  getHeroExpressionCycleDuration,
  normalizePointerToStage,
  resolveActiveSequenceStep,
  resolveMascotClipMap,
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
  it('scales grounded 3D pitch/yaw tilt angles within maxTiltRad', () => {
    const tilt = computeTargetTilt({ x: 0.5, y: -1 }, 0.2);

    expect(tilt.rotationX).toBeCloseTo(0.1);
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

describe('resolveActiveSequenceStep', () => {
  it('follows the exact rest -> listening -> rest -> dancing -> rest -> mirror sequence', () => {
    expect(HERO_EXPRESSION_SEQUENCE.map((step) => step.expression)).toEqual([
      'rest',
      'listening',
      'rest',
      'dancing',
      'rest',
      'mirror',
    ]);
  });

  it('advances through every step in order and wraps cleanly at cycle boundaries', () => {
    const totalCycle = getHeroExpressionCycleDuration();

    expect(resolveActiveSequenceStep(0)).toEqual({ stepIndex: 0, expression: 'rest' });
    expect(resolveActiveSequenceStep(3.0)).toEqual({ stepIndex: 1, expression: 'listening' });
    expect(resolveActiveSequenceStep(7.0)).toEqual({ stepIndex: 2, expression: 'rest' });
    expect(resolveActiveSequenceStep(9.5)).toEqual({ stepIndex: 3, expression: 'dancing' });
    expect(resolveActiveSequenceStep(14.0)).toEqual({ stepIndex: 4, expression: 'rest' });
    expect(resolveActiveSequenceStep(16.0)).toEqual({ stepIndex: 5, expression: 'mirror' });
    expect(resolveActiveSequenceStep(totalCycle + 0.1)).toEqual({
      stepIndex: 0,
      expression: 'rest',
    });
    expect(resolveActiveSequenceStep(Number.NaN)).toEqual({ stepIndex: 0, expression: 'rest' });
  });
});

describe('resolveMascotClipMap', () => {
  it('matches canonical and Blender/Mixamo clip names case-insensitively', () => {
    expect(resolveMascotClipMap(['Rest', 'Listening', 'Dancing', 'Mirror'])).toEqual({
      rest: 'Rest',
      listening: 'Listening',
      dancing: 'Dancing',
      mirror: 'Mirror',
    });

    expect(
      resolveMascotClipMap([
        'Armature|Idle_Standing',
        'Armature|Headphones_Vibing',
        'Armature|Mid-Groove_Step',
        'Armature|Looking_In_Mirror',
      ]),
    ).toEqual({
      rest: 'Armature|Idle_Standing',
      listening: 'Armature|Headphones_Vibing',
      dancing: 'Armature|Mid-Groove_Step',
      mirror: 'Armature|Looking_In_Mirror',
    });
  });
});

describe('computeModelFitTransform', () => {
  it('scales and centers a bounding box to targetHeight without floating', () => {
    const fit = computeModelFitTransform({ x: 2, y: 4, z: 2 }, { x: 0, y: 2, z: 0 }, 2);

    expect(fit.scale).toBeCloseTo(0.5);
    expect(fit.offset).toEqual({ x: 0, y: -1, z: 0 });
  });

  it('returns identity transform safely for degenerate bounds', () => {
    expect(computeModelFitTransform({ x: 0, y: 0, z: 0 }, { x: 1, y: 1, z: 1 }, 2)).toEqual({
      scale: 1,
      offset: { x: 0, y: 0, z: 0 },
    });
  });
});
