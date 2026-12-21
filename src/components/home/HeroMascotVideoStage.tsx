import { useEffect, useRef } from 'react';
import styles from './HeroMascotVideoStage.module.css';

const DEFAULT_VIDEO_LABEL = 'Animated Jazicorn Option B vinyl mascot loop';

export interface HeroMascotVideoStageProps {
  readonly videoSrc: string;
  readonly webmSrc?: string;
  readonly posterSrc: string;
  readonly ariaLabel?: string;
  readonly isPlaying: boolean;
  readonly onError: () => void;
}

/**
 * Seamless looping HTML5 video stage for the animated Option B vinyl mascot,
 * synchronized with `WebGLStageBoundary` pause/play, hidden-tab, and offscreen signals.
 */
export function HeroMascotVideoStage({
  videoSrc,
  webmSrc,
  posterSrc,
  ariaLabel = DEFAULT_VIDEO_LABEL,
  isPlaying,
  onError,
}: HeroMascotVideoStageProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    if (!isPlaying) {
      video.pause();
      return;
    }

    let cancelled = false;
    void video.play().catch((error: unknown) => {
      // Browser autoplay restrictions leave the poster and manual playback available.
      if (cancelled || (error instanceof DOMException && error.name === 'NotAllowedError')) return;
      onError();
    });
    return () => {
      cancelled = true;
      video.pause();
    };
  }, [isPlaying, onError]);

  return (
    <video
      aria-label={ariaLabel}
      autoPlay={isPlaying}
      className={styles.video}
      disablePictureInPicture
      loop
      muted
      onError={onError}
      playsInline
      poster={posterSrc}
      preload={isPlaying ? 'auto' : 'none'}
      ref={videoRef}
    >
      {webmSrc ? <source src={webmSrc} type="video/webm" /> : null}
      <source src={videoSrc} type="video/mp4" />
    </video>
  );
}
