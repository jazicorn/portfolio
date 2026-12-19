import { lazy, useEffect, useState } from 'react';
import { HERO_MASCOT_MODEL, SITE_ASSETS } from '../../config/site';
import { formatCoordinateValue } from '../../lib/homeState';
import { useEasternTime } from '../../lib/useEasternTime';
import { useReducedMotion } from '../../motion/useReducedMotion';
import { WebGLStageBoundary } from '../motion/WebGLStageBoundary';
import styles from './HomeHero.module.css';

const LazyHeroMascotStage = lazy(() => import('./HeroMascotStage'));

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

  const mascotModelUrl = HERO_MASCOT_MODEL.url;
  const mascotVisual = (
    <img
      alt="Jazicorn Option B vinyl mascot standing in silver streetwear"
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
          <span>Hello, I’m </span>
          <span className={styles.serifAccent}>Jazicorn.</span>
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

          {mascotModelUrl ? (
            <WebGLStageBoundary
              className={styles.stageBoundary}
              label="Jazicorn 3D living mascot stage"
              pauseLabel="[ || PAUSE ]"
              playLabel="[ ▶ PLAY ]"
              renderStage={({ isPlaying, reportError }) => (
                <LazyHeroMascotStage
                  isPlaying={isPlaying}
                  modelUrl={mascotModelUrl}
                  onError={reportError}
                  pointerX={pointer.x}
                  pointerY={pointer.y}
                  staticFallback={mascotVisual}
                />
              )}
              staticFallback={mascotVisual}
            />
          ) : (
            <div className={styles.stageBoundary}>{mascotVisual}</div>
          )}
        </div>

        <p className={styles.intro}>
          Creative software engineer building resilient web systems and tactile interfaces — based
          in the United States.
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
