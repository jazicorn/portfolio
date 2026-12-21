import { useCallback, useEffect, useReducer, useRef, type RefObject } from 'react';
import { detectWebGL2Support, getIsDocumentVisible, getPrefersReducedMotion } from './capabilities';
import {
  INITIAL_STAGE_SIGNALS,
  deriveStagePlayback,
  reduceStageSignals,
  type StagePlaybackState,
} from './stageState';
import { useReducedMotion } from './useReducedMotion';

const VIEWPORT_INTERSECTION_THRESHOLD = 0.01;

export interface UseStagePlaybackOptions {
  readonly requireWebGL2?: boolean;
}

export interface StagePlaybackController {
  readonly playback: StagePlaybackState;
  readonly isUserPaused: boolean;
  readonly containerRef: RefObject<HTMLDivElement | null>;
  readonly togglePause: () => void;
  readonly reportError: () => void;
}

/**
 * Coordinates client hydration, WebGL 2 detection, reduced motion, tab visibility,
 * viewport intersection, and user pause state for a WebGL/motion stage.
 */
export function useStagePlayback({
  requireWebGL2 = true,
}: UseStagePlaybackOptions = {}): StagePlaybackController {
  const [signals, dispatch] = useReducer(reduceStageSignals, INITIAL_STAGE_SIGNALS);
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    dispatch({
      type: 'HYDRATED',
      hasWebGL2: requireWebGL2 ? detectWebGL2Support() : true,
      isDocumentVisible: getIsDocumentVisible(),
      prefersReducedMotion: getPrefersReducedMotion(),
    });

    const handleVisibilityChange = () => {
      dispatch({ type: 'SET_DOCUMENT_VISIBLE', value: getIsDocumentVisible() });
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [requireWebGL2]);

  const handleViewportChange = useCallback((isInViewport: boolean) => {
    dispatch({ type: 'SET_IN_VIEWPORT', value: isInViewport });
  }, []);

  useViewportIntersection(containerRef, handleViewportChange);

  const togglePause = useCallback(() => {
    dispatch({ type: 'TOGGLE_USER_PAUSE' });
  }, []);

  const reportError = useCallback(() => {
    dispatch({ type: 'SET_ERROR' });
  }, []);

  return {
    playback: deriveStagePlayback({ ...signals, prefersReducedMotion }),
    isUserPaused: signals.isUserPaused,
    containerRef,
    togglePause,
    reportError,
  };
}

function useViewportIntersection(
  containerRef: RefObject<HTMLDivElement | null>,
  onChange: (isInViewport: boolean) => void,
): void {
  useEffect(() => {
    const element = containerRef.current;

    if (!element) return;
    if (typeof IntersectionObserver === 'undefined') {
      onChange(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1);

        if (entry) {
          onChange(entry.isIntersecting);
        }
      },
      { threshold: VIEWPORT_INTERSECTION_THRESHOLD },
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
    };
  }, [containerRef, onChange]);
}
