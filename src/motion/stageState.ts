/**
 * Runtime inputs that determine whether a WebGL/interactive stage can run or must fall back.
 */
export interface StageSignals {
  readonly isMounted: boolean;
  readonly hasWebGL2: boolean;
  readonly prefersReducedMotion: boolean;
  readonly isUserPaused: boolean;
  readonly isDocumentVisible: boolean;
  readonly isInViewport: boolean;
  readonly hasError: boolean;
}

/**
 * Reason why a stage renders its static fallback instead of the interactive WebGL view.
 */
export type StageFallbackReason = 'ssr' | 'error' | 'no-webgl2' | 'reduced-motion';

/**
 * Reason why an interactive stage's animation loop is currently paused.
 */
export type StagePauseReason = 'user' | 'hidden-tab' | 'offscreen';

/**
 * Derived playback state for an interactive WebGL/motion stage.
 */
export type StagePlaybackState =
  | {
      readonly mode: 'static-fallback';
      readonly fallbackReason: StageFallbackReason;
      readonly isPlaying: false;
      readonly pauseReason: null;
      readonly canTogglePlayback: false;
    }
  | {
      readonly mode: 'interactive';
      readonly fallbackReason: null;
      readonly isPlaying: boolean;
      readonly pauseReason: StagePauseReason | null;
      readonly canTogglePlayback: true;
    };

/**
 * State transition events accepted by `reduceStageSignals`.
 */
export type StagePlaybackEvent =
  | {
      readonly type: 'HYDRATED';
      readonly hasWebGL2: boolean;
      readonly isDocumentVisible: boolean;
      readonly prefersReducedMotion: boolean;
    }
  | { readonly type: 'SET_REDUCED_MOTION'; readonly value: boolean }
  | { readonly type: 'TOGGLE_USER_PAUSE' }
  | { readonly type: 'SET_USER_PAUSED'; readonly value: boolean }
  | { readonly type: 'SET_DOCUMENT_VISIBLE'; readonly value: boolean }
  | { readonly type: 'SET_IN_VIEWPORT'; readonly value: boolean }
  | { readonly type: 'SET_ERROR' }
  | { readonly type: 'RESET_ERROR' };

/**
 * Inputs for deciding whether client-side smooth scrolling should be active.
 */
export interface SmoothScrollGateInput {
  readonly isMounted: boolean;
  readonly prefersReducedMotion: boolean;
}

/**
 * SSR-safe initial signals before client hydration completes.
 */
export const INITIAL_STAGE_SIGNALS: StageSignals = {
  isMounted: false,
  hasWebGL2: false,
  prefersReducedMotion: false,
  isUserPaused: false,
  isDocumentVisible: true,
  isInViewport: false,
  hasError: false,
};

/**
 * Pure reducer applying runtime lifecycle events to stage signals.
 */
export function reduceStageSignals(signals: StageSignals, event: StagePlaybackEvent): StageSignals {
  switch (event.type) {
    case 'HYDRATED':
      return {
        ...signals,
        isMounted: true,
        hasWebGL2: event.hasWebGL2,
        isDocumentVisible: event.isDocumentVisible,
        prefersReducedMotion: event.prefersReducedMotion,
      };
    case 'SET_REDUCED_MOTION':
      return { ...signals, prefersReducedMotion: event.value };
    case 'TOGGLE_USER_PAUSE':
      return { ...signals, isUserPaused: !signals.isUserPaused };
    case 'SET_USER_PAUSED':
      return { ...signals, isUserPaused: event.value };
    case 'SET_DOCUMENT_VISIBLE':
      return { ...signals, isDocumentVisible: event.value };
    case 'SET_IN_VIEWPORT':
      return { ...signals, isInViewport: event.value };
    case 'SET_ERROR':
      return { ...signals, hasError: true };
    case 'RESET_ERROR':
      return { ...signals, hasError: false };
  }
}

/**
 * Derives whether a stage renders its static fallback or runs interactively, and whether its loop plays.
 */
export function deriveStagePlayback(signals: StageSignals): StagePlaybackState {
  const fallbackReason = getFallbackReason(signals);

  if (fallbackReason !== null) {
    return {
      mode: 'static-fallback',
      fallbackReason,
      isPlaying: false,
      pauseReason: null,
      canTogglePlayback: false,
    };
  }

  const pauseReason = getPauseReason(signals);

  return {
    mode: 'interactive',
    fallbackReason: null,
    isPlaying: pauseReason === null,
    pauseReason,
    canTogglePlayback: true,
  };
}

/**
 * Returns true only when smooth scrolling is safe to activate on the client.
 */
export function shouldEnableSmoothScroll(input: SmoothScrollGateInput): boolean {
  return input.isMounted && !input.prefersReducedMotion;
}

function getFallbackReason(signals: StageSignals): StageFallbackReason | null {
  if (!signals.isMounted) {
    return 'ssr';
  }

  if (signals.hasError) {
    return 'error';
  }

  if (!signals.hasWebGL2) {
    return 'no-webgl2';
  }

  if (signals.prefersReducedMotion) {
    return 'reduced-motion';
  }

  return null;
}

function getPauseReason(signals: StageSignals): StagePauseReason | null {
  if (signals.isUserPaused) {
    return 'user';
  }

  if (!signals.isDocumentVisible) {
    return 'hidden-tab';
  }

  if (!signals.isInViewport) {
    return 'offscreen';
  }

  return null;
}
