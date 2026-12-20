export interface Point2D {
  readonly x: number;
  readonly y: number;
}

export interface ArchitectureSlabPose {
  readonly index: number;
  readonly y: number;
  readonly z: number;
  readonly scale: number;
  readonly isActive: boolean;
}

export interface RibbonSlidePose {
  readonly index: number;
  readonly relativeOffset: number;
  readonly x: number;
  readonly y: number;
  readonly z: number;
  readonly rotationY: number;
  readonly scale: number;
  readonly opacity: number;
  readonly isVisible: boolean;
}

const DEFAULT_ASTROID_EXPONENT = 3;
const MIN_ASTROID_SEGMENTS = 16;
const SLAB_BASE_SPACING = 0.42;
const SLAB_ACTIVE_SPREAD = 0.24;
const SLAB_ACTIVE_FORWARD_Z = 0.32;
const SLAB_ACTIVE_SCALE = 1.06;
const RIBBON_STEP_X = 2.65;
const RIBBON_ARC_DEPTH = 0.72;
const RIBBON_TILT_RADIANS = 0.34;
const RIBBON_MAX_VISIBLE_DISTANCE = 2.4;

/**
 * Generates closed 2D contour points for a 4-point Astroid Star matching
 * the Jazicorn architectural star motif (`x = r * cos^3(t)`, `y = r * sin^3(t)`).
 */
export function computeAstroidContourPoints(
  segments = 64,
  radius = 1,
  exponent = DEFAULT_ASTROID_EXPONENT,
): readonly Point2D[] {
  const safeSegments = Math.max(MIN_ASTROID_SEGMENTS, Math.floor(segments));
  const safeRadius = Math.max(0.01, radius);
  const safeExponent = Math.max(1, exponent);
  const points: Point2D[] = [];

  for (let i = 0; i < safeSegments; i += 1) {
    const theta = (i / safeSegments) * Math.PI * 2;
    const cosT = Math.cos(theta);
    const sinT = Math.sin(theta);

    points.push({
      x: safeRadius * Math.sign(cosT) * Math.abs(cosT) ** safeExponent,
      y: safeRadius * Math.sign(sinT) * Math.abs(sinT) ** safeExponent,
    });
  }

  return points;
}

/**
 * Computes deterministic vertical positions, separation spread, and focus offsets
 * for an isometric stack of architecture layers (index 0 at top, last index at bottom).
 */
export function computeArchitectureStackLayout(
  count: number,
  activeIndex: number,
): readonly ArchitectureSlabPose[] {
  if (count <= 0) {
    return [];
  }

  const clampedActive = clampInteger(activeIndex, 0, count - 1);
  const centerIndex = (count - 1) / 2;
  const poses: ArchitectureSlabPose[] = [];

  for (let index = 0; index < count; index += 1) {
    const isActive = index === clampedActive;
    const baseY = (centerIndex - index) * SLAB_BASE_SPACING;
    const separation =
      index < clampedActive ? SLAB_ACTIVE_SPREAD : index > clampedActive ? -SLAB_ACTIVE_SPREAD : 0;

    poses.push({
      index,
      y: baseY + separation,
      z: isActive ? SLAB_ACTIVE_FORWARD_Z : 0,
      scale: isActive ? SLAB_ACTIVE_SCALE : 1,
      isActive,
    });
  }

  return poses;
}

/**
 * Computes curved 3D exhibition ribbon transforms for a slide given the active slide
 * index and normalized pointer drag offset (`-1` to `1`).
 */
export function computeRibbonSlidePose(
  slideIndex: number,
  activeIndex: number,
  total: number,
  dragOffset = 0,
): RibbonSlidePose {
  const safeTotal = Math.max(1, total);
  const clampedActive = clampInteger(activeIndex, 0, safeTotal - 1);
  const clampedDrag = clampNumber(dragOffset, -1, 1);
  const relativeOffset = slideIndex - clampedActive + clampedDrag;
  const distance = Math.abs(relativeOffset);
  const clampedAngleFactor = clampNumber(relativeOffset, -2, 2);

  return {
    index: slideIndex,
    relativeOffset,
    x: relativeOffset * RIBBON_STEP_X,
    y: -Math.min(distance * 0.08, 0.24),
    z: -Math.min(distance * distance * RIBBON_ARC_DEPTH, 2.8),
    rotationY: -clampedAngleFactor * RIBBON_TILT_RADIANS,
    scale: Math.max(0.76, 1 - distance * 0.11),
    opacity: Math.max(0, 1 - distance * 0.42),
    isVisible: distance <= RIBBON_MAX_VISIBLE_DISTANCE,
  };
}

/**
 * Normalizes horizontal pointer drag distance in pixels into a bounded `-1..1`
 * ribbon scrub factor for live 3D exhibition tilt feedback.
 */
export function normalizeRibbonDragOffset(deltaPx: number, stageWidthPx: number): number {
  if (stageWidthPx <= 0 || !Number.isFinite(deltaPx) || !Number.isFinite(stageWidthPx)) {
    return 0;
  }

  return clampNumber(deltaPx / stageWidthPx, -1, 1);
}

function clampInteger(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) {
    return min;
  }

  return Math.min(max, Math.max(min, Math.round(value)));
}

function clampNumber(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) {
    return 0;
  }

  return Math.min(max, Math.max(min, value));
}
