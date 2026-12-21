import type { CSSProperties } from 'react';
import { SITE_ASSETS, SITE_META } from '../config/site';
import { PRELOADER_EXIT_DURATION_MS, PRELOADER_SKIP_ID } from '../lib/preloaderState';
import { usePreloaderController } from '../lib/usePreloaderController';
import styles from './SitePreloader.module.css';

const STATUS_LOADING_LABEL = 'INITIALIZING EXPERIENCE';
const STATUS_READY_LABEL = 'READY  ·  REVEALING CANVAS';
const CAPTION_LOADING_LABEL = 'Loading systems.';
const CAPTION_READY_LABEL = 'Ready.';
const BOTTOM_TELEMETRY_LABEL = 'FONTS  ·  MOTION  ·  MASCOT STAGE';
const SKIP_BUTTON_LABEL = '[ SKIP / ESC ]';

/**
 * Full-viewport Obsidian Curtain preloader matching Figma Loading (`146:15` / `146:70` / `147:70`).
 * Renders from the prerendered document so it covers the page before hydration, while the early
 * bootstrap attribute hides it immediately for returning sessions and `prefers-reduced-motion`.
 */
export function SitePreloader() {
  const { phase, progress, skip } = usePreloaderController();

  if (phase === 'done') {
    return null;
  }

  const isReadyOrExiting = phase === 'ready' || phase === 'exiting';
  const curtainStyle = {
    '--preloader-exit-duration': `${PRELOADER_EXIT_DURATION_MS}ms`,
  } as CSSProperties;

  return (
    <div
      aria-label={`Loading ${SITE_META.title}`}
      className={styles.curtain}
      data-lenis-prevent=""
      data-phase={phase}
      role="region"
      style={curtainStyle}
    >
      <PreloaderBlueprintGrid />
      <PreloaderTopBar isReady={isReadyOrExiting} />
      <PreloaderCenterStage isReady={isReadyOrExiting} progress={progress} />
      <PreloaderBottomBar onSkip={skip} />
    </div>
  );
}

function PreloaderBlueprintGrid() {
  return (
    <div aria-hidden="true" className={styles.blueprintGrid}>
      <span className={styles.railLine} data-rail="left" />
      <span className={styles.railLine} data-rail="mid-left" />
      <span className={styles.railLine} data-rail="center" />
      <span className={styles.railLine} data-rail="mid-right" />
      <span className={styles.railLine} data-rail="right" />
      <span className={styles.horizonLine} />
      <span className={styles.crosshair} data-pos="tl" />
      <span className={styles.crosshair} data-pos="tr" />
      <span className={styles.crosshair} data-pos="bl" />
      <span className={styles.crosshair} data-pos="br" />
    </div>
  );
}

interface PreloaderTopBarProps {
  readonly isReady: boolean;
}

function PreloaderTopBar({ isReady }: PreloaderTopBarProps) {
  return (
    <header className={styles.topBar}>
      <div className={styles.brand}>
        <img
          alt=""
          className={styles.brandMark}
          decoding="async"
          height={24}
          src={SITE_ASSETS.brandMark}
          width={24}
        />
        <span className={styles.wordmark}>{SITE_META.wordmark}</span>
        <span className={styles.brandDomain}>{`//  ${SITE_META.title.toUpperCase()}`}</span>
      </div>

      <p aria-live="polite" className={styles.statusSignal} role="status">
        <span aria-hidden="true" className={styles.signalDot} />
        <span>{isReady ? STATUS_READY_LABEL : STATUS_LOADING_LABEL}</span>
      </p>
    </header>
  );
}

interface PreloaderCenterStageProps {
  readonly isReady: boolean;
  readonly progress: number;
}

function PreloaderCenterStage({ isReady, progress }: PreloaderCenterStageProps) {
  const railStyle = { '--preloader-progress': `${progress}%` } as CSSProperties;

  return (
    <div className={styles.centerStage}>
      <p className={styles.eyebrow}>
        <img alt="" height={14} src={SITE_ASSETS.accentAstroidStar} width={14} />
        <span>{`SYSTEM BOOT  //  PORTFOLIO EDITION ${SITE_META.copyrightYear}`}</span>
      </p>

      <PreloaderMascotStage />

      <div className={styles.counterBlock}>
        <p className={styles.counter}>{`${progress}%`}</p>
        <p className={styles.caption}>{isReady ? CAPTION_READY_LABEL : CAPTION_LOADING_LABEL}</p>
      </div>

      <div className={styles.progressGroup}>
        <div aria-hidden="true" className={styles.progressTrack} style={railStyle}>
          <span className={styles.progressFill} />
        </div>

        <div aria-hidden="true" className={styles.swatchBar}>
          <span className={styles.swatchSakura} />
          <span className={styles.swatchButter} />
          <span className={styles.swatchSky} />
          <span className={styles.swatchLilac} />
        </div>
      </div>
    </div>
  );
}

const MASCOT_CORNERS = [
  { pos: 'tl', src: SITE_ASSETS.accentCornerTl },
  { pos: 'tr', src: SITE_ASSETS.accentCornerTr },
  { pos: 'bl', src: SITE_ASSETS.accentCornerBl },
  { pos: 'br', src: SITE_ASSETS.accentCornerBr },
] as const;

function PreloaderMascotStage() {
  return (
    <div className={styles.mascotStage}>
      {MASCOT_CORNERS.map((corner) => (
        <img
          alt=""
          className={styles.corner}
          data-pos={corner.pos}
          height={14}
          key={corner.pos}
          loading="lazy"
          src={corner.src}
          width={14}
        />
      ))}
      <img
        alt=""
        className={styles.mascotImage}
        decoding="async"
        height={128}
        loading="lazy"
        src={SITE_ASSETS.mascotStandingHero}
        width={128}
      />
    </div>
  );
}

interface PreloaderBottomBarProps {
  readonly onSkip: () => void;
}

function PreloaderBottomBar({ onSkip }: PreloaderBottomBarProps) {
  return (
    <footer className={styles.bottomBar}>
      <p>{`${SITE_META.title.toUpperCase()}  //  ${SITE_META.copyrightYear}`}</p>
      <p className={styles.bottomCenter}>{BOTTOM_TELEMETRY_LABEL}</p>
      <button className={styles.skipButton} id={PRELOADER_SKIP_ID} onClick={onSkip} type="button">
        {SKIP_BUTTON_LABEL}
      </button>
    </footer>
  );
}
