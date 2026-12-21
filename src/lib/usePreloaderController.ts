import { useCallback, useEffect, useRef, useState } from 'react';
import { getPrefersReducedMotion } from '../motion/capabilities';
import {
  PRELOADER_ACTIVE_ATTRIBUTE,
  PRELOADER_COMPLETE_EVENT,
  PRELOADER_EXIT_DURATION_MS,
  PRELOADER_MAX_DURATION_MS,
  PRELOADER_MIN_DURATION_MS,
  PRELOADER_READY_HOLD_MS,
  computePreloaderProgress,
  readPreloaderSeen,
  shouldShowPreloader,
  writePreloaderSeen,
  type PreloaderPhase,
  type StorageLike,
} from './preloaderState';

export interface PreloaderController {
  readonly phase: PreloaderPhase;
  readonly progress: number;
  readonly skip: () => void;
}

interface ReadinessTracker {
  readonly isReady: () => boolean;
  readonly dispose: () => void;
}

interface PreloaderRunOptions {
  readonly storage: StorageLike | null;
  readonly onProgress: (progress: number) => void;
  readonly onPhaseChange: (phase: PreloaderPhase) => void;
  readonly onSkip: () => void;
}

interface RunHandles {
  isStopped: boolean;
  frameId: number | null;
  readyTimer: number | null;
  exitTimer: number | null;
}

interface ExitSequenceOptions {
  readonly handles: RunHandles;
  readonly storage: StorageLike | null;
  readonly onPhaseChange: (phase: PreloaderPhase) => void;
  readonly onBeforeExit: () => void;
  readonly onComplete: () => void;
}

/**
 * Coordinates the once-per-session preloader animation loop, readiness checks,
 * Escape-key dismissal, and guaranteed cleanup on skip or unmount.
 */
export function usePreloaderController(): PreloaderController {
  const [phase, setPhase] = useState<PreloaderPhase>('loading');
  const [progress, setProgress] = useState(0);
  const stopRunRef = useRef<(() => void) | null>(null);

  const skip = useCallback(() => {
    stopRunRef.current?.();
    stopRunRef.current = null;
    writePreloaderSeen(getSessionStorageSafely());
    setProgress(100);
    setPhase('done');
  }, []);

  useEffect(() => {
    const storage = getSessionStorageSafely();
    const shouldRun = shouldShowPreloader({
      hasSeenInSession: readPreloaderSeen(storage),
      prefersReducedMotion: getPrefersReducedMotion(),
    });

    if (!shouldRun || !document.documentElement.hasAttribute(PRELOADER_ACTIVE_ATTRIBUTE)) {
      setPhase('done');
      return;
    }

    const stopRun = startPreloaderRun({
      storage,
      onProgress: setProgress,
      onPhaseChange: setPhase,
      onSkip: skip,
    });
    stopRunRef.current = stopRun;

    return () => {
      stopRun();
      stopRunRef.current = null;
    };
  }, [skip]);

  useEffect(() => {
    if (phase === 'done') document.dispatchEvent(new Event(PRELOADER_COMPLETE_EVENT));
  }, [phase]);

  return { phase, progress, skip };
}

function startPreloaderRun({
  storage,
  onProgress,
  onPhaseChange,
  onSkip,
}: PreloaderRunOptions): () => void {
  const handles: RunHandles = {
    isStopped: false,
    frameId: null,
    readyTimer: null,
    exitTimer: null,
  };
  const startTime = Number(document.documentElement.getAttribute(PRELOADER_ACTIVE_ATTRIBUTE));
  const readiness = createReadinessTracker();
  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') onSkip();
  };

  const stop = () => {
    if (handles.isStopped) return;
    handles.isStopped = true;
    window.removeEventListener('keydown', handleKeyDown);
    readiness.dispose();
    if (handles.frameId !== null) window.cancelAnimationFrame(handles.frameId);
    if (handles.readyTimer !== null) window.clearTimeout(handles.readyTimer);
    if (handles.exitTimer !== null) window.clearTimeout(handles.exitTimer);
  };

  const tick = (now: number) => {
    if (handles.isStopped) return;
    const next = computePreloaderProgress({
      elapsedMs: now - startTime,
      minDurationMs: PRELOADER_MIN_DURATION_MS,
      maxDurationMs: PRELOADER_MAX_DURATION_MS,
      isReady: readiness.isReady(),
    });
    onProgress(next);

    if (next >= 100) {
      scheduleExitSequence({
        handles,
        storage,
        onPhaseChange,
        onBeforeExit: () => window.removeEventListener('keydown', handleKeyDown),
        onComplete: stop,
      });
      return;
    }

    handles.frameId = window.requestAnimationFrame(tick);
  };

  window.addEventListener('keydown', handleKeyDown);
  handles.frameId = window.requestAnimationFrame(tick);
  return stop;
}

function scheduleExitSequence({
  handles,
  storage,
  onPhaseChange,
  onBeforeExit,
  onComplete,
}: ExitSequenceOptions): void {
  writePreloaderSeen(storage);
  onPhaseChange('ready');

  handles.readyTimer = window.setTimeout(() => {
    if (handles.isStopped) return;
    onBeforeExit();
    onPhaseChange('exiting');

    handles.exitTimer = window.setTimeout(() => {
      if (handles.isStopped) return;
      onComplete();
      onPhaseChange('done');
    }, PRELOADER_EXIT_DURATION_MS);
  }, PRELOADER_READY_HOLD_MS);
}

function createReadinessTracker(): ReadinessTracker {
  let isDocumentLoaded = document.readyState === 'complete';
  let areFontsReady = !document.fonts?.ready;
  const markDocumentLoaded = () => {
    isDocumentLoaded = true;
  };
  const markFontsReady = () => {
    areFontsReady = true;
  };

  if (!isDocumentLoaded) {
    window.addEventListener('load', markDocumentLoaded, { once: true });
  }

  if (document.fonts?.ready) {
    void document.fonts.ready.then(markFontsReady, markFontsReady);
  }

  return {
    isReady: () => isDocumentLoaded && areFontsReady,
    dispose: () => window.removeEventListener('load', markDocumentLoaded),
  };
}

function getSessionStorageSafely(): StorageLike | null {
  if (typeof window === 'undefined') {
    return null;
  }

  try {
    return window.sessionStorage;
  } catch {
    return null;
  }
}
