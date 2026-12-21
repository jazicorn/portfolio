import { useEffect, useState } from 'react';
import { SITE_ASSETS, SITE_META } from '../../config/site';
import { formatCoordinateValue } from '../../lib/homeState';
import { useEasternTime } from '../../lib/useEasternTime';
import { useReducedMotion } from '../../motion/useReducedMotion';
import { useStagePlayback } from '../../motion/useStagePlayback';
import { StageBoundaryView } from '../motion/WebGLStageBoundary';
import { HeroMascotVideoStage } from './HeroMascotVideoStage';
import styles from './HomeHero.module.css';

interface PointerCoordinates {
  readonly x: number;
  readonly y: number;
}

/**
 * Full-bleed Home Hero matching Figma 01 — Hero with Haoqi Blueprint Rail mask,
 * display greeting, bracketed mascot stage inside WebGLStageBoundary, and telemetry HUD.
 */
export function HomeHero() {
  const easternTime = useEasternTime();
  const prefersReducedMotion = useReducedMotion();
  const pointer = usePointerCoordinates(!prefersReducedMotion);
  const stagePlayback = useStagePlayback({ requireWebGL2: false });

  const mascotVisual = (
    <img
      alt="Jazicorn, a unicorn in silver streetwear"
      className={styles.mascotImage}
      decoding="async"
      fetchPriority="high"
      height={272}
      src={SITE_ASSETS.mascotStandingHero}
      width={272}
    />
  );

  return (
    <section aria-labelledby="home-hero-heading" className={styles.hero}>
      <div aria-hidden="true" className={styles.blueprintRail}>
        <span className={styles.railLine} data-rail="left" />
        <span className={styles.railLine} data-rail="mid-left" />
        <span className={styles.railLine} data-rail="center" />
        <span className={styles.railLine} data-rail="mid-right" />
        <span className={styles.railLine} data-rail="right" />
        <span className={styles.crosshair} data-pos="tl" />
        <span className={styles.crosshair} data-pos="tc" />
        <span className={styles.crosshair} data-pos="tr" />
        <span className={styles.crosshair} data-pos="bl" />
        <span className={styles.crosshair} data-pos="br" />
      </div>

      <div className={styles.content} data-motion="hero">
        <h1 className={styles.greeting} id="home-hero-heading">
          Hello, I’m Jazicorn.
        </h1>

        <div className={styles.stageFrame}>
          <img
            alt=""
            className={styles.cornerTl}
            height={14}
            src={SITE_ASSETS.accentCornerTl}
            width={14}
          />
          <img
            alt=""
            className={styles.cornerTr}
            height={14}
            src={SITE_ASSETS.accentCornerTr}
            width={14}
          />
          <img
            alt=""
            className={styles.cornerBl}
            height={14}
            src={SITE_ASSETS.accentCornerBl}
            width={14}
          />
          <img
            alt=""
            className={styles.cornerBr}
            height={14}
            src={SITE_ASSETS.accentCornerBr}
            width={14}
          />

          <StageBoundaryView
            className={styles.stageBoundary}
            controller={stagePlayback}
            label="Jazicorn living mascot stage"
            renderStage={({ isPlaying, reportError }) => (
              <HeroMascotVideoStage
                ariaLabel="Jazicorn, an animated unicorn in silver streetwear"
                isPlaying={isPlaying}
                onError={reportError}
                posterSrc={SITE_ASSETS.mascotStandingHero}
                videoSrc={SITE_ASSETS.heroMascotVideo}
                webmSrc={SITE_ASSETS.heroMascotVideoWebm}
              />
            )}
            showControl={false}
            staticFallback={mascotVisual}
          />
        </div>

        <p className={styles.intro}>
          I’m {SITE_META.author}, a software engineer building developer tools, backend platforms,
          and experiences for the web.
        </p>
      </div>

      <div className={styles.hud}>
        <p className={styles.hudMeta}>
          {easternTime ? `${easternTime}  ·  UNITED STATES` : 'UNITED STATES'}
        </p>
        <a className={styles.scrollCue} href="#manifesto">
          SCROLL ↓
        </a>
        <div className={styles.hudTelemetry}>
          <img alt="" height={14} src={SITE_ASSETS.accentLivePulse} width={14} />
          <span className={styles.hudCoords}>
            {`X: ${formatCoordinateValue(pointer.x)}  Y: ${formatCoordinateValue(pointer.y)}`}
          </span>
          {stagePlayback.playback.canTogglePlayback ? (
            <>
              <span aria-hidden="true" className={styles.hudSeparator}>
                ·
              </span>
              <button
                aria-label={
                  stagePlayback.isUserPaused ? 'Play mascot animation' : 'Pause mascot animation'
                }
                aria-pressed={stagePlayback.isUserPaused}
                className={styles.hudPauseButton}
                onClick={stagePlayback.togglePause}
                type="button"
              >
                {stagePlayback.isUserPaused ? '[ ▶ PLAY ]' : '[ || PAUSE ]'}
              </button>
            </>
          ) : null}
        </div>
      </div>
    </section>
  );
}

function usePointerCoordinates(isEnabled: boolean): PointerCoordinates {
  const [coords, setCoords] = useState<PointerCoordinates>({ x: 0, y: 0 });

  useEffect(() => {
    if (!isEnabled) {
      return;
    }

    let frameId: number | null = null;
    let latestX = 0;
    let latestY = 0;

    const handlePointerMove = (event: PointerEvent) => {
      latestX = event.clientX;
      latestY = event.clientY;

      if (frameId !== null) {
        return;
      }

      frameId = window.requestAnimationFrame(() => {
        frameId = null;
        setCoords({ x: latestX, y: latestY });
      });
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, [isEnabled]);

  return coords;
}
