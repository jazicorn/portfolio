export type EditorialMotionRole = 'hero' | 'reveal' | 'stagger' | 'parallax-peeking';

export const EDITORIAL_MOTION_ATTR = 'data-motion';

export interface EditorialMotionGateInput {
  readonly isMounted: boolean;
  readonly prefersReducedMotion: boolean;
}

/**
 * Centralized timing, distance, and ScrollTrigger configuration for editorial motion.
 * All durations stay brief and non-blocking per `.codex/design/MOTION.md`.
 */
export const EDITORIAL_MOTION_CONFIG = {
  ease: 'power3.out',
  heroDurationSec: 0.55,
  heroOffsetPx: 14,
  revealDurationSec: 0.55,
  revealOffsetPx: 20,
  staggerStepSec: 0.065,
  staggerMaxDelaySec: 0.32,
  scrollTriggerStart: 'top 88%',
  peekingStartYPercent: 14,
  peekingScrubSec: 0.6,
} as const;

/**
 * Returns true only when client-side editorial GSAP choreography is safe to run.
 */
export function shouldEnableEditorialMotion(input: EditorialMotionGateInput): boolean {
  return input.isMounted && !input.prefersReducedMotion;
}

/**
 * Builds the attribute selector for a specific semantic editorial motion role.
 */
export function getEditorialMotionSelector(role: EditorialMotionRole): string {
  return `[${EDITORIAL_MOTION_ATTR}="${role}"]`;
}

/**
 * Computes a bounded stagger delay for a sibling item so longer lists never stall reveal.
 */
export function computeCappedStagger(
  index: number,
  stepSec: number = EDITORIAL_MOTION_CONFIG.staggerStepSec,
  maxDelaySec: number = EDITORIAL_MOTION_CONFIG.staggerMaxDelaySec,
): number {
  if (!Number.isFinite(index) || index <= 0) {
    return 0;
  }

  const safeStep = Number.isFinite(stepSec) && stepSec > 0 ? stepSec : 0;
  const safeMax = Number.isFinite(maxDelaySec) && maxDelaySec >= 0 ? maxDelaySec : 0;

  return Math.min(safeMax, Math.floor(index) * safeStep);
}
