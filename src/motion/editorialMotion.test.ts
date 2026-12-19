import { describe, expect, it } from 'vite-plus/test';
import {
  EDITORIAL_MOTION_CONFIG,
  computeCappedStagger,
  getEditorialMotionSelector,
  shouldEnableEditorialMotion,
} from './editorialMotion';

describe('shouldEnableEditorialMotion', () => {
  it('enables editorial motion only when mounted on the client and reduced motion is off', () => {
    expect(shouldEnableEditorialMotion({ isMounted: false, prefersReducedMotion: false })).toBe(
      false,
    );
    expect(shouldEnableEditorialMotion({ isMounted: false, prefersReducedMotion: true })).toBe(
      false,
    );
    expect(shouldEnableEditorialMotion({ isMounted: true, prefersReducedMotion: true })).toBe(
      false,
    );
    expect(shouldEnableEditorialMotion({ isMounted: true, prefersReducedMotion: false })).toBe(
      true,
    );
  });
});

describe('getEditorialMotionSelector', () => {
  it('builds exact data-motion attribute selectors for each semantic role', () => {
    expect(getEditorialMotionSelector('hero')).toBe('[data-motion="hero"]');
    expect(getEditorialMotionSelector('reveal')).toBe('[data-motion="reveal"]');
    expect(getEditorialMotionSelector('stagger')).toBe('[data-motion="stagger"]');
    expect(getEditorialMotionSelector('parallax-peeking')).toBe('[data-motion="parallax-peeking"]');
  });
});

describe('computeCappedStagger', () => {
  it('scales linearly for early siblings and caps delay for long lists', () => {
    expect(computeCappedStagger(0, 0.06, 0.3)).toBe(0);
    expect(computeCappedStagger(2, 0.06, 0.3)).toBeCloseTo(0.12);
    expect(computeCappedStagger(20, 0.06, 0.3)).toBe(0.3);
    expect(computeCappedStagger(-3, 0.06, 0.3)).toBe(0);
  });
});

describe('EDITORIAL_MOTION_CONFIG', () => {
  it('keeps editorial durations brief and bounded', () => {
    expect(EDITORIAL_MOTION_CONFIG.heroDurationSec).toBeLessThanOrEqual(0.75);
    expect(EDITORIAL_MOTION_CONFIG.revealDurationSec).toBeLessThanOrEqual(0.75);
    expect(EDITORIAL_MOTION_CONFIG.staggerMaxDelaySec).toBeLessThanOrEqual(0.4);
  });
});
