import { REDUCED_MOTION_QUERY } from '../motion/capabilities';

export const PRELOADER_STORAGE_KEY = 'jazicorn:preloader-seen';
export const PRELOADER_SKIP_ATTRIBUTE = 'data-preloader-skip';
export const PRELOADER_MIN_DURATION_MS = 950;
export const PRELOADER_MAX_DURATION_MS = 1800;
export const PRELOADER_READY_HOLD_MS = 220;
export const PRELOADER_EXIT_DURATION_MS = 520;

export type PreloaderPhase = 'loading' | 'ready' | 'exiting' | 'done';

export interface PreloaderVisibilityInput {
  readonly hasSeenInSession: boolean;
  readonly prefersReducedMotion: boolean;
}

export interface PreloaderProgressInput {
  readonly elapsedMs: number;
  readonly minDurationMs: number;
  readonly maxDurationMs: number;
  readonly isReady: boolean;
}

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

const PRE_READY_CAP = 92;

/**
 * Determines whether the preloader curtain should run for the current browser session.
 */
export function shouldShowPreloader({
  hasSeenInSession,
  prefersReducedMotion,
}: PreloaderVisibilityInput): boolean {
  return !hasSeenInSession && !prefersReducedMotion;
}

/**
 * Builds the early inline bootstrap script that marks sessions which should skip the
 * preloader before first paint, matching the client controller's visibility rules.
 */
export function buildPreloaderBootstrapScript(): string {
  return `(function(){var seen=false;var reduce=false;try{seen=window.sessionStorage.getItem(${JSON.stringify(PRELOADER_STORAGE_KEY)})==='1';}catch(error){}try{reduce=!!(window.matchMedia&&window.matchMedia(${JSON.stringify(REDUCED_MOTION_QUERY)}).matches);}catch(error){}if(seen||reduce){document.documentElement.setAttribute(${JSON.stringify(PRELOADER_SKIP_ATTRIBUTE)},'true');}})();`;
}

/**
 * Computes deterministic integer progress (0..100) for the preloader counter.
 * Smoothly eases toward 92% while waiting for fonts/readiness, completing at 100%
 * once ready past `minDurationMs` or when the `maxDurationMs` safety ceiling is reached.
 */
export function computePreloaderProgress({
  elapsedMs,
  minDurationMs,
  maxDurationMs,
  isReady,
}: PreloaderProgressInput): number {
  const safeElapsed = Math.max(0, Number.isFinite(elapsedMs) ? elapsedMs : 0);
  const safeMin = Math.max(1, minDurationMs);
  const safeMax = Math.max(safeMin, maxDurationMs);

  if (safeElapsed >= safeMax) {
    return 100;
  }

  if (isReady && safeElapsed >= safeMin) {
    return 100;
  }

  const ratio = Math.min(1, safeElapsed / safeMin);
  const eased = 1 - (1 - ratio) ** 3;
  return Math.min(PRE_READY_CAP, Math.round(eased * PRE_READY_CAP));
}

/**
 * Safely checks whether the preloader has already run in the current session.
 */
export function readPreloaderSeen(storage: StorageLike | null | undefined): boolean {
  if (!storage) {
    return false;
  }

  try {
    return storage.getItem(PRELOADER_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

/**
 * Safely persists that the preloader has completed or been skipped for this session.
 */
export function writePreloaderSeen(storage: StorageLike | null | undefined): void {
  if (!storage) {
    return;
  }

  try {
    storage.setItem(PRELOADER_STORAGE_KEY, '1');
  } catch {
    // Ignore storage quota or private-mode security errors.
  }
}
