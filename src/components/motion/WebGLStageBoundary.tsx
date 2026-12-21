import { Suspense, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { useStagePlayback, type StagePlaybackController } from '../../motion/useStagePlayback';
import { StageErrorBoundary } from './StageErrorBoundary';
import styles from './WebGLStageBoundary.module.css';

const DEFAULT_PAUSE_LABEL = 'Pause animation';
const DEFAULT_PLAY_LABEL = 'Play animation';

export interface StageRenderProps {
  readonly isPlaying: boolean;
  readonly reportError: () => void;
}

export interface StageBoundaryViewProps {
  readonly controller: StagePlaybackController;
  readonly label: string;
  readonly staticFallback: ReactNode;
  readonly renderStage: (props: StageRenderProps) => ReactNode;
  readonly pauseLabel?: string;
  readonly playLabel?: string;
  readonly showControl?: boolean;
  readonly className?: string;
}

export interface WebGLStageBoundaryProps {
  readonly label: string;
  readonly staticFallback: ReactNode;
  readonly renderStage: (props: StageRenderProps) => ReactNode;
  readonly pauseLabel?: string;
  readonly playLabel?: string;
  readonly requireWebGL2?: boolean;
  readonly showControl?: boolean;
  readonly className?: string;
}

/**
 * Presentational stage wrapper driven by an existing `StagePlaybackController`,
 * allowing callers to place the pause/play control elsewhere (e.g. a HUD bar)
 * without registering duplicate visibility or intersection observers.
 */
export function StageBoundaryView({
  controller,
  label,
  staticFallback,
  renderStage,
  pauseLabel = DEFAULT_PAUSE_LABEL,
  playLabel = DEFAULT_PLAY_LABEL,
  showControl = true,
  className,
}: StageBoundaryViewProps) {
  const { playback, isUserPaused, containerRef, togglePause, reportError } = controller;
  const rootClassName = className ? `${styles.stage} ${className}` : styles.stage;
  const stage = playback.mode === 'interactive' && (
    <StageErrorBoundary fallback={staticFallback} onError={reportError}>
      <Suspense fallback={staticFallback}>
        {renderStage({ isPlaying: playback.isPlaying, reportError })}
      </Suspense>
    </StageErrorBoundary>
  );

  // Detach the canvas subtree on unmount: Fiber can retain its last renderer
  // and event target, which would otherwise keep the entire route DOM alive.
  const scene = stage && controller.sceneHost ? createPortal(stage, controller.sceneHost) : stage;

  return (
    <div aria-label={label} className={rootClassName} ref={containerRef} role="region">
      {scene || staticFallback}

      {showControl && playback.canTogglePlayback ? (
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

/**
 * Client-only, lazy-ready motion/WebGL stage wrapper with automatic static fallback,
 * offscreen/hidden-tab pausing, error isolation, and an optional pause/play toggle.
 */
export function WebGLStageBoundary({ requireWebGL2 = true, ...rest }: WebGLStageBoundaryProps) {
  const controller = useStagePlayback({ requireWebGL2 });

  return <StageBoundaryView controller={controller} {...rest} />;
}
