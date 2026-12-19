export interface StagePointerVector {
  readonly x: number;
  readonly y: number;
}

export interface StageTiltAngles {
  readonly rotationX: number;
  readonly rotationY: number;
}

export type HeroMascotExpression = 'rest' | 'listening' | 'dancing' | 'mirror';

export interface HeroExpressionStep {
  readonly expression: HeroMascotExpression;
  readonly durationSec: number;
}

export interface ActiveSequenceStep {
  readonly stepIndex: number;
  readonly expression: HeroMascotExpression;
}

export interface Vec3Tuple {
  readonly x: number;
  readonly y: number;
  readonly z: number;
}

export interface ModelFitTransform {
  readonly scale: number;
  readonly offset: Vec3Tuple;
}

export type MascotClipMap = Readonly<Partial<Record<HeroMascotExpression, string>>>;

const CLIP_NAME_PATTERNS: Readonly<Record<HeroMascotExpression, readonly string[]>> = {
  rest: ['rest', 'idle', 'standing', 'stand'],
  listening: ['listening', 'headphones', 'music', 'listen'],
  dancing: ['dancing', 'dance', 'groove', 'mid-groove'],
  mirror: ['mirror', 'looking-in-mirror', 'looking_in_mirror', 'look-mirror'],
};

/**
 * Ordered skeletal animation sequence returning to rest between each gesture:
 * rest -> listening to music -> rest -> dancing -> rest -> looking in the mirror.
 */
export const HERO_EXPRESSION_SEQUENCE: readonly HeroExpressionStep[] = [
  { expression: 'rest', durationSec: 2.6 },
  { expression: 'listening', durationSec: 4.0 },
  { expression: 'rest', durationSec: 2.2 },
  { expression: 'dancing', durationSec: 4.4 },
  { expression: 'rest', durationSec: 2.2 },
  { expression: 'mirror', durationSec: 4.0 },
] as const;

/**
 * Centralized camera, framing, lighting, and skeletal transition parameters
 * for the Home Hero `.glb` React Three Fiber stage.
 */
export const HERO_STAGE_CONFIG = {
  cameraFovDeg: 32,
  cameraDistance: 4.2,
  dprRange: [1, 2] as [number, number],
  targetModelHeight: 2.15,
  maxTiltRad: 0.14,
  tiltDampLambda: 5.5,
  pointerDampLambda: 6.0,
  crossFadeDurationSec: 0.45,
  maxDeltaSec: 0.1,
} as const;

/**
 * Normalizes viewport pointer coordinates into a clamped `[-1, 1]` stage vector
 * where `+x` points right and `+y` points upward.
 */
export function normalizePointerToStage(
  clientX: number,
  clientY: number,
  viewportWidth: number,
  viewportHeight: number,
): StagePointerVector {
  if (
    !Number.isFinite(clientX) ||
    !Number.isFinite(clientY) ||
    !Number.isFinite(viewportWidth) ||
    !Number.isFinite(viewportHeight) ||
    viewportWidth <= 0 ||
    viewportHeight <= 0
  ) {
    return { x: 0, y: 0 };
  }

  const normalizedX = (clientX / viewportWidth) * 2 - 1;
  const normalizedY = 1 - (clientY / viewportHeight) * 2;

  return {
    x: clampUnit(normalizedX),
    y: clampUnit(normalizedY),
  };
}

/**
 * Maps a normalized `[-1, 1]` pointer vector to subtle grounded 3D yaw/pitch tilt angles.
 */
export function computeTargetTilt(
  pointer: StagePointerVector,
  maxTiltRad: number = HERO_STAGE_CONFIG.maxTiltRad,
): StageTiltAngles {
  const safeMax = Number.isFinite(maxTiltRad) ? Math.abs(maxTiltRad) : 0;

  return {
    rotationX: -clampUnit(pointer.y) * safeMax * 0.5,
    rotationY: clampUnit(pointer.x) * safeMax,
  };
}

/**
 * Applies framerate-independent exponential damping while clamping large frame deltas
 * (such as tab-resume spikes) to prevent snapping or instability.
 */
export function dampValue(
  current: number,
  target: number,
  lambda: number,
  deltaSec: number,
  maxDeltaSec: number = HERO_STAGE_CONFIG.maxDeltaSec,
): number {
  if (!Number.isFinite(current) || !Number.isFinite(target)) {
    return 0;
  }

  if (!Number.isFinite(lambda) || lambda <= 0 || !Number.isFinite(deltaSec) || deltaSec <= 0) {
    return current;
  }

  const safeDelta = Math.min(Math.max(0, maxDeltaSec), deltaSec);
  const factor = 1 - Math.exp(-lambda * safeDelta);
  return current + (target - current) * factor;
}

/**
 * Computes total duration of one complete Hero skeletal expression cycle in seconds.
 */
export function getHeroExpressionCycleDuration(
  sequence: readonly HeroExpressionStep[] = HERO_EXPRESSION_SEQUENCE,
): number {
  return sequence.reduce((sum, step) => sum + Math.max(0, step.durationSec), 0);
}

/**
 * Resolves the active sequence step and expression for a given elapsed playback time.
 */
export function resolveActiveSequenceStep(
  elapsedSec: number,
  sequence: readonly HeroExpressionStep[] = HERO_EXPRESSION_SEQUENCE,
): ActiveSequenceStep {
  const fallbackExpression = sequence[0]?.expression ?? 'rest';

  if (!Number.isFinite(elapsedSec) || elapsedSec <= 0 || sequence.length === 0) {
    return { stepIndex: 0, expression: fallbackExpression };
  }

  const totalDuration = getHeroExpressionCycleDuration(sequence);

  if (totalDuration <= 0) {
    return { stepIndex: 0, expression: fallbackExpression };
  }

  let remaining = elapsedSec % totalDuration;

  for (let index = 0; index < sequence.length; index += 1) {
    const step = sequence[index];

    if (!step) {
      continue;
    }

    const duration = Math.max(0, step.durationSec);

    if (remaining < duration) {
      return { stepIndex: index, expression: step.expression };
    }

    remaining -= duration;
  }

  return { stepIndex: 0, expression: fallbackExpression };
}

/**
 * Maps exported `.glb` animation clip names to canonical Hero mascot expressions
 * using case-insensitive matching across common Blender/Mixamo naming conventions.
 */
export function resolveMascotClipMap(clipNames: readonly string[]): MascotClipMap {
  const matched: Partial<Record<HeroMascotExpression, string>> = {};
  const expressions: readonly HeroMascotExpression[] = ['rest', 'listening', 'dancing', 'mirror'];

  for (const expression of expressions) {
    const clipName = findMatchingClipName(clipNames, CLIP_NAME_PATTERNS[expression]);

    if (clipName) {
      matched[expression] = clipName;
    }
  }

  return matched;
}

/**
 * Computes uniform scale and centering offset so any exported `.glb` fits consistently
 * inside the Hero stage frame without clipping or floating.
 */
export function computeModelFitTransform(
  boundsSize: Vec3Tuple,
  boundsCenter: Vec3Tuple,
  targetHeight: number = HERO_STAGE_CONFIG.targetModelHeight,
): ModelFitTransform {
  const maxDimension = Math.max(boundsSize.x, boundsSize.y, boundsSize.z);

  if (
    !Number.isFinite(maxDimension) ||
    maxDimension <= 0 ||
    !Number.isFinite(targetHeight) ||
    targetHeight <= 0
  ) {
    return { scale: 1, offset: { x: 0, y: 0, z: 0 } };
  }

  const scale = targetHeight / maxDimension;

  return {
    scale,
    offset: {
      x: normalizeZero(-boundsCenter.x * scale),
      y: normalizeZero(-boundsCenter.y * scale),
      z: normalizeZero(-boundsCenter.z * scale),
    },
  };
}

function findMatchingClipName(
  clipNames: readonly string[],
  patterns: readonly string[],
): string | undefined {
  for (const pattern of patterns) {
    const exact = clipNames.find((name) => name.trim().toLowerCase() === pattern);

    if (exact) {
      return exact;
    }
  }

  for (const pattern of patterns) {
    const partial = clipNames.find((name) => name.trim().toLowerCase().includes(pattern));

    if (partial) {
      return partial;
    }
  }

  return undefined;
}

function clampUnit(value: number): number {
  if (!Number.isFinite(value)) {
    return 0;
  }

  const clamped = Math.min(1, Math.max(-1, value));
  return normalizeZero(clamped);
}

function normalizeZero(value: number): number {
  return value === 0 ? 0 : value;
}
