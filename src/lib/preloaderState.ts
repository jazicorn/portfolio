import { REDUCED_MOTION_QUERY } from '../motion/capabilities';
import { PREFERENCE_ON, REDUCE_MOTION_KEY } from './sitePreferences';

export const PRELOADER_STORAGE_KEY = 'jazicorn:preloader-seen';
export const PRELOADER_ACTIVE_ATTRIBUTE = 'data-preloader-active';
export const PRELOADER_SKIP_ID = 'skip-preloader';
export const PRELOADER_COMPLETE_EVENT = 'jazicorn:preloader-complete';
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
 * Opt in only after installing dismissal and a watchdog independent of React.
 * Share the loading window with hydration instead of starting it over on mount.
 */
export function buildPreloaderBootstrapScript(): string {
  const revealDuration = PRELOADER_READY_HOLD_MS + PRELOADER_EXIT_DURATION_MS;
  const deadline = PRELOADER_MAX_DURATION_MS + revealDuration;
  return `(function(){
    var root=document.documentElement, key=${JSON.stringify(PRELOADER_STORAGE_KEY)};
    var active=${JSON.stringify(PRELOADER_ACTIVE_ATTRIBUTE)}, skip=${JSON.stringify(PRELOADER_SKIP_ID)};
    var complete=${JSON.stringify(PRELOADER_COMPLETE_EVENT)}, options={capture:true};
    try {
      if(window.localStorage.getItem(${JSON.stringify(REDUCE_MOTION_KEY)})===${JSON.stringify(PREFERENCE_ON)}) return;
      if(window.sessionStorage.getItem(key)==='1'||window.matchMedia(${JSON.stringify(REDUCED_MOTION_QUERY)}).matches) return;
    } catch(e) { return; }
    function release(){
      root.removeAttribute(active);
      clearTimeout(timer);
      document.removeEventListener('keydown', keyboard, options);
      document.removeEventListener('click', click, options);
      document.removeEventListener(complete, release);
      try { window.sessionStorage.setItem(key,'1'); } catch(e) { return; }
    }
    function keyboard(event){
      if(event.key==='Escape') return release();
      if(event.key!=='Tab') return;
      var button=document.getElementById(skip);
      if(button){ event.preventDefault(); button.focus({preventScroll:true}); }
    }
    function click(event){ if(event.target.id===skip) release(); }
    function expire(){
      var button=document.getElementById(skip);
      if(!button||!button.closest('[data-phase="ready"],[data-phase="exiting"]')) return release();
      timer=setTimeout(release,${revealDuration});
    }
    var timer=setTimeout(expire,${deadline});
    document.addEventListener('keydown', keyboard, options);
    document.addEventListener('click', click, options);
    document.addEventListener(complete, release);
    root.setAttribute(active,String(performance.now()));
  })();`;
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
