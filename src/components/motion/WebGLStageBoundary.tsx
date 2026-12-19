import { Suspense, type ReactNode } from 'react';
import { useStagePlayback } from '../../motion/useStagePlayback';
import { StageErrorBoundary } from './StageErrorBoundary';
import styles from './WebGLStageBoundary.module.css';

const DEFAULT_PAUSE_LABEL = 'Pause animation';
const DEFAULT_PLAY_LABEL = 'Play animation';

export interface StageRenderProps {
  readonly isPlaying: boolean;
  readonly reportError: () => void;
}

export interface WebGLStageBoundaryProps {
  readonly label: string;
  readonly staticFallback: ReactNode;
  readonly renderStage: (props: StageRenderProps) => ReactNode;
  readonly pauseLabel?: string;
  readonly playLabel?: string;
  readonly requireWebGL2?: boolean;
  readonly className?: string;
}

/**
 * Client-only, lazy-ready WebGL 2 stage wrapper with automatic static fallback,
 * offscreen/hidden-tab pausing, error isolation, and an accessible pause/play toggle.
 */
export function WebGLStageBoundary({
  label,
  staticFallback,
  renderStage,
  pauseLabel = DEFAULT_PAUSE_LABEL,
  playLabel = DEFAULT_PLAY_LABEL,
  requireWebGL2 = true,
  className,
}: WebGLStageBoundaryProps) {
  const { playback, isUserPaused, containerRef, togglePause, reportError } = useStagePlayback({
    requireWebGL2,
  });
  const rootClassName = className ? `${styles.stage} ${className}` : styles.stage;

  return (
    <div aria-label={label} className={rootClassName} ref={containerRef} role="region">
      {playback.mode === 'interactive' ? (
        <StageErrorBoundary fallback={staticFallback} onError={reportError}>
          <Suspense fallback={staticFallback}>
            {renderStage({ isPlaying: playback.isPlaying, reportError })}
          </Suspense>
        </StageErrorBoundary>
      ) : (
        staticFallback
      )}

      {playback.canTogglePlayback ? (
        <button
          aria-pressed={isUserPaused}
          className={styles.control}
          onClick={togglePause}
          type="button"
        >
          {isUserPaused ? playLabel : pauseLabel}
        </button>
      ) : null}
    </div>
  );
}
