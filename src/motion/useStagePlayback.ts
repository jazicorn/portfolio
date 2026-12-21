import {
  useCallback,
  useEffect,
  useReducer,
  useRef,
  useState,
  type Dispatch,
  type RefObject,
} from 'react';
import { detectWebGL2Support, getIsDocumentVisible } from './capabilities';
import {
  INITIAL_STAGE_SIGNALS,
  deriveStagePlayback,
  reduceStageSignals,
  type StagePlaybackEvent,
  type StagePlaybackState,
} from './stageState';
import { useReducedMotion } from './useReducedMotion';

const VIEWPORT_INTERSECTION_THRESHOLD = 0.01;
const STAGE_ACTIVATION_MARGIN = '480px 0px';

export interface UseStagePlaybackOptions {
  readonly requireWebGL2?: boolean;
  readonly deferUntilNear?: boolean;
}

export interface StagePlaybackController {
  readonly playback: StagePlaybackState;
  readonly isUserPaused: boolean;
  readonly containerRef: RefObject<HTMLDivElement | null>;
  readonly sceneHost: HTMLDivElement | null;
  readonly togglePause: () => void;
  readonly reportError: () => void;
}

/**
 * Coordinates client hydration, WebGL 2 detection, reduced motion, tab visibility,
 * viewport intersection, and user pause state for a WebGL/motion stage.
 */
export function useStagePlayback({
  requireWebGL2 = true,
  deferUntilNear = false,
}: UseStagePlaybackOptions = {}): StagePlaybackController {
  const [signals, dispatch] = useReducer(reduceStageSignals, INITIAL_STAGE_SIGNALS);
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const handleViewportChange = useCallback((isInViewport: boolean) => {
    dispatch({ type: 'SET_IN_VIEWPORT', value: isInViewport });
  }, []);
  const togglePause = useCallback(() => dispatch({ type: 'TOGGLE_USER_PAUSE' }), []);
  const reportError = useCallback(() => dispatch({ type: 'SET_ERROR' }), []);
  const sceneHost = useStageActivation(containerRef, dispatch, {
    enabled: !prefersReducedMotion && !signals.isMounted,
    requireWebGL2,
    deferUntilNear,
  });

  useViewportIntersection(containerRef, handleViewportChange);
  useDocumentVisibility(signals.isMounted, dispatch);

  return {
    playback: deriveStagePlayback({ ...signals, prefersReducedMotion }),
    isUserPaused: signals.isUserPaused,
    containerRef,
    sceneHost,
    togglePause,
    reportError,
  };
}

function useStageActivation(
  containerRef: StagePlaybackController['containerRef'],
  dispatch: Dispatch<StagePlaybackEvent>,
  {
    enabled,
    requireWebGL2,
    deferUntilNear,
  }: Required<UseStagePlaybackOptions> & {
    readonly enabled: boolean;
  },
) {
  const [sceneHost, setSceneHost] = useState<HTMLDivElement | null>(null);

  useEffect(() => {
    const element = containerRef.current;
    if (!element || !enabled) return;

    const activate = () => {
      const supported = !requireWebGL2 || detectWebGL2Support();
      if (supported && requireWebGL2) setSceneHost(element);
      dispatch({
        type: 'HYDRATED',
        hasWebGL2: supported,
        isDocumentVisible: getIsDocumentVisible(),
        prefersReducedMotion: false,
      });
    };

    if (!deferUntilNear || typeof IntersectionObserver === 'undefined') {
      activate();
      return;
    }

    return activateOnApproach(element, activate);
  }, [containerRef, dispatch, enabled, requireWebGL2, deferUntilNear]);

  return sceneHost;
}

function useDocumentVisibility(isMounted: boolean, dispatch: Dispatch<StagePlaybackEvent>) {
  useEffect(() => {
    if (!isMounted) return;
    const handleVisibilityChange = () => {
      dispatch({ type: 'SET_DOCUMENT_VISIBLE', value: getIsDocumentVisible() });
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [isMounted, dispatch]);
}

/** Warm a scene once; only actual viewport intersection can start its animation. */
function activateOnApproach(element: HTMLElement, activate: () => void) {
  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      activate();
    },
    { rootMargin: STAGE_ACTIVATION_MARGIN },
  );
  observer.observe(element);
  return () => observer.disconnect();
}

/** Observe the element itself, falling back to visible on older browsers. */
export function useViewportIntersection(
  containerRef: RefObject<HTMLElement | null>,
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
