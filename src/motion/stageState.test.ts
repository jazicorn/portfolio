import { describe, expect, it } from 'vite-plus/test';
import {
  INITIAL_STAGE_SIGNALS,
  deriveStagePlayback,
  reduceStageSignals,
  shouldEnableSmoothScroll,
  type StageSignals,
} from './stageState';

function createInteractiveSignals(overrides: Partial<StageSignals> = {}): StageSignals {
  return {
    ...INITIAL_STAGE_SIGNALS,
    isMounted: true,
    hasWebGL2: true,
    prefersReducedMotion: false,
    isUserPaused: false,
    isDocumentVisible: true,
    isInViewport: true,
    hasError: false,
    ...overrides,
  };
}

describe('deriveStagePlayback', () => {
  it('renders static fallback during SSR before hydration', () => {
    const playback = deriveStagePlayback(INITIAL_STAGE_SIGNALS);

    expect(playback).toEqual({
      mode: 'static-fallback',
      fallbackReason: 'ssr',
      isPlaying: false,
      pauseReason: null,
      canTogglePlayback: false,
    });
  });

  it('prioritizes error, missing WebGL2, and reduced-motion fallbacks in order', () => {
    const errorState = deriveStagePlayback(
      createInteractiveSignals({ hasError: true, hasWebGL2: false, prefersReducedMotion: true }),
    );
    const noWebGLState = deriveStagePlayback(
      createInteractiveSignals({ hasWebGL2: false, prefersReducedMotion: true }),
    );
    const reducedMotionState = deriveStagePlayback(
      createInteractiveSignals({ prefersReducedMotion: true }),
    );

    expect(errorState.fallbackReason).toBe('error');
    expect(noWebGLState.fallbackReason).toBe('no-webgl2');
    expect(reducedMotionState.fallbackReason).toBe('reduced-motion');
    expect(reducedMotionState.isPlaying).toBe(false);
    expect(reducedMotionState.canTogglePlayback).toBe(false);
  });

  it('plays when mounted, capable, visible, in viewport, and unpaused', () => {
    const playback = deriveStagePlayback(createInteractiveSignals());

    expect(playback).toEqual({
      mode: 'interactive',
      fallbackReason: null,
      isPlaying: true,
      pauseReason: null,
      canTogglePlayback: true,
    });
  });

  it('pauses interactively with user > hidden-tab > offscreen precedence', () => {
    const userPaused = deriveStagePlayback(
      createInteractiveSignals({
        isUserPaused: true,
        isDocumentVisible: false,
        isInViewport: false,
      }),
    );
    const hiddenTab = deriveStagePlayback(
      createInteractiveSignals({ isDocumentVisible: false, isInViewport: false }),
    );
    const offscreen = deriveStagePlayback(createInteractiveSignals({ isInViewport: false }));

    expect(userPaused).toEqual({
      mode: 'interactive',
      fallbackReason: null,
      isPlaying: false,
      pauseReason: 'user',
      canTogglePlayback: true,
    });
    expect(hiddenTab.pauseReason).toBe('hidden-tab');
    expect(hiddenTab.isPlaying).toBe(false);
    expect(offscreen.pauseReason).toBe('offscreen');
    expect(offscreen.isPlaying).toBe(false);
  });
});

describe('reduceStageSignals', () => {
  it('keeps a manually paused stage paused after site motion is restored', () => {
    const paused = createInteractiveSignals({ isUserPaused: true });
    const reduced = reduceStageSignals(paused, { type: 'SET_REDUCED_MOTION', value: true });
    expect(deriveStagePlayback(reduced).mode).toBe('static-fallback');
    const restored = reduceStageSignals(reduced, { type: 'SET_REDUCED_MOTION', value: false });
    expect(deriveStagePlayback(restored).pauseReason).toBe('user');
  });

  it('waits for viewport confirmation before starting playback after hydration', () => {
    const hydrated = reduceStageSignals(INITIAL_STAGE_SIGNALS, {
      type: 'HYDRATED',
      hasWebGL2: true,
      isDocumentVisible: true,
      prefersReducedMotion: false,
    });
    expect(deriveStagePlayback(hydrated).isPlaying).toBe(false);
    const visible = reduceStageSignals(hydrated, { type: 'SET_IN_VIEWPORT', value: true });
    expect(deriveStagePlayback(visible).isPlaying).toBe(true);
  });

  it('remembers viewport entry while deferred scene activation is pending', () => {
    const pending = reduceStageSignals(INITIAL_STAGE_SIGNALS, {
      type: 'SET_IN_VIEWPORT',
      value: true,
    });
    expect(deriveStagePlayback(pending).mode).toBe('static-fallback');
    const active = reduceStageSignals(pending, {
      type: 'HYDRATED',
      hasWebGL2: true,
      isDocumentVisible: true,
      prefersReducedMotion: false,
    });
    expect(deriveStagePlayback(active).isPlaying).toBe(true);
    const away = reduceStageSignals(active, { type: 'SET_IN_VIEWPORT', value: false });
    expect(deriveStagePlayback(away)).toMatchObject({
      mode: 'interactive',
      pauseReason: 'offscreen',
    });
  });

  it('preserves user pause preference across tab hide/show and offscreen/onscreen transitions', () => {
    let signals = reduceStageSignals(INITIAL_STAGE_SIGNALS, {
      type: 'HYDRATED',
      hasWebGL2: true,
      isDocumentVisible: true,
      prefersReducedMotion: false,
    });

    signals = reduceStageSignals(signals, { type: 'TOGGLE_USER_PAUSE' });
    signals = reduceStageSignals(signals, { type: 'SET_DOCUMENT_VISIBLE', value: false });
    signals = reduceStageSignals(signals, { type: 'SET_IN_VIEWPORT', value: false });
    signals = reduceStageSignals(signals, { type: 'SET_DOCUMENT_VISIBLE', value: true });
    signals = reduceStageSignals(signals, { type: 'SET_IN_VIEWPORT', value: true });

    expect(deriveStagePlayback(signals)).toEqual({
      mode: 'interactive',
      fallbackReason: null,
      isPlaying: false,
      pauseReason: 'user',
      canTogglePlayback: true,
    });

    signals = reduceStageSignals(signals, { type: 'TOGGLE_USER_PAUSE' });

    expect(deriveStagePlayback(signals).isPlaying).toBe(true);
  });

  it('transitions to error fallback and can recover on reset', () => {
    const hydrated = createInteractiveSignals();
    const errored = reduceStageSignals(hydrated, { type: 'SET_ERROR' });
    const recovered = reduceStageSignals(errored, { type: 'RESET_ERROR' });

    expect(deriveStagePlayback(errored).fallbackReason).toBe('error');
    expect(deriveStagePlayback(recovered).mode).toBe('interactive');
    expect(deriveStagePlayback(recovered).isPlaying).toBe(true);
  });

  it('updates reduced-motion and explicit user pause flags cleanly', () => {
    const hydrated = createInteractiveSignals();
    const reduced = reduceStageSignals(hydrated, { type: 'SET_REDUCED_MOTION', value: true });
    const paused = reduceStageSignals(hydrated, { type: 'SET_USER_PAUSED', value: true });

    expect(deriveStagePlayback(reduced).fallbackReason).toBe('reduced-motion');
    expect(deriveStagePlayback(paused).pauseReason).toBe('user');
  });
});

describe('shouldEnableSmoothScroll', () => {
  it('enables smooth scrolling only when mounted and reduced motion is off', () => {
    expect(shouldEnableSmoothScroll({ isMounted: false, prefersReducedMotion: false })).toBe(false);
    expect(shouldEnableSmoothScroll({ isMounted: false, prefersReducedMotion: true })).toBe(false);
    expect(shouldEnableSmoothScroll({ isMounted: true, prefersReducedMotion: true })).toBe(false);
    expect(shouldEnableSmoothScroll({ isMounted: true, prefersReducedMotion: false })).toBe(true);
  });
});
