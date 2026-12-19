export interface StagePointerVector {
  readonly x: number;
  readonly y: number;
}

export interface StageTiltAngles {
  readonly rotationX: number;
  readonly rotationY: number;
}

/**
 * Centralized geometric, camera, and motion parameters for the Home Hero WebGL stage.
 */
export const HERO_STAGE_CONFIG = {
  cameraFovDeg: 34,
  cameraDistance: 3.8,
  dprRange: [1, 2] as [number, number],
  planeSize: 2.18,
  planeSegments: 24,
  maxTiltRad: 0.16,
  tiltDampLambda: 5.5,
  pointerDampLambda: 6.0,
  breathAmplitude: 0.045,
  breathSpeedRadPerSec: 1.65,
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
 * Maps a normalized `[-1, 1]` pointer vector to subtle 3D stage tilt Euler angles in radians.
 */
export function computeTargetTilt(
  pointer: StagePointerVector,
  maxTiltRad: number = HERO_STAGE_CONFIG.maxTiltRad,
): StageTiltAngles {
  const safeMax = Number.isFinite(maxTiltRad) ? Math.abs(maxTiltRad) : 0;

  return {
    rotationX: -clampUnit(pointer.y) * safeMax,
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
 * Computes a smooth sinusoidal vertical breath offset for the living mascot stage.
 */
export function computeBreathOffset(
  elapsedSec: number,
  amplitude: number = HERO_STAGE_CONFIG.breathAmplitude,
  speedRadPerSec: number = HERO_STAGE_CONFIG.breathSpeedRadPerSec,
): number {
  if (
    !Number.isFinite(elapsedSec) ||
    !Number.isFinite(amplitude) ||
    !Number.isFinite(speedRadPerSec)
  ) {
    return 0;
  }

  return Math.sin(elapsedSec * speedRadPerSec) * amplitude;
}

function clampUnit(value: number): number {
  if (!Number.isFinite(value)) {
    return 0;
  }

  const clamped = Math.min(1, Math.max(-1, value));
  return clamped === 0 ? 0 : clamped;
}
