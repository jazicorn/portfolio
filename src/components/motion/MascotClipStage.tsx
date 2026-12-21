import type { MascotClipMedia } from '../../config/mascotClips';
import { useStagePlayback } from '../../motion/useStagePlayback';
import { HeroMascotVideoStage } from '../home/HeroMascotVideoStage';
import { StageBoundaryView } from './WebGLStageBoundary';
import styles from './MascotClipStage.module.css';

export interface MascotClipStageProps {
  readonly media: MascotClipMedia;
  readonly width: number;
  readonly height: number;
  readonly className?: string;
  readonly blendMode?: 'normal' | 'multiply';
  readonly isDecorative?: boolean;
  readonly dataMotion?: string;
}

/**
 * Reusable looping Option B mascot video stage with SSR, reduced-motion,
 * offscreen, hidden-tab, and error fallbacks to the matching static WebP render.
 */
export function MascotClipStage({
  media,
  width,
  height,
  className,
  blendMode = 'normal',
  isDecorative = false,
  dataMotion,
}: MascotClipStageProps) {
  const controller = useStagePlayback({ requireWebGL2: false, deferUntilNear: true });
  const rootClassName = className ? `${styles.frame} ${className}` : styles.frame;

  const staticFallback = (
    <img
      alt={isDecorative ? '' : media.alt}
      className={styles.fallbackImage}
      decoding="async"
      height={height}
      loading="lazy"
      src={media.posterSrc}
      width={width}
    />
  );

  return (
    <div
      aria-hidden={isDecorative ? true : undefined}
      className={rootClassName}
      data-blend={blendMode}
      data-motion={dataMotion}
    >
      <StageBoundaryView
        className={styles.boundary}
        controller={controller}
        label={media.stageLabel}
        renderStage={({ isPlaying, reportError }) => (
          <HeroMascotVideoStage
            ariaLabel={media.stageLabel}
            isPlaying={isPlaying}
            key={media.mp4Src}
            onError={reportError}
            posterSrc={media.posterSrc}
            videoSrc={media.mp4Src}
            webmSrc={media.webmSrc}
          />
        )}
        showControl={false}
        staticFallback={staticFallback}
      />
    </div>
  );
}
