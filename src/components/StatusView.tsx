import { Link } from '@tanstack/react-router';
import { SITE_ASSETS } from '../config/site';
import { getStatusPageConfig, type HttpStatusCode, type StatusAction } from '../lib/statusPages';
import { useStagePlayback } from '../motion/useStagePlayback';
import { HeroMascotVideoStage } from './home/HeroMascotVideoStage';
import { StageBoundaryView } from './motion/WebGLStageBoundary';
import { StatusTelemetryBar } from './StatusTelemetryBar';
import styles from './StatusView.module.css';

export interface StatusViewProps {
  readonly code: HttpStatusCode;
  readonly onRetry?: () => void;
}

/**
 * Unified Gallery Mat Cutout status view implementing the Figma Status Suite
 * (404 Light, 500 Dark, 403 Cool Sakura, 503 Powder Sky) with animated MP4 mascot clips,
 * reduced-motion static fallbacks, and accessible recovery actions.
 */
export function StatusView({ code, onRetry }: StatusViewProps) {
  const config = getStatusPageConfig(code);
  const stagePlayback = useStagePlayback({ requireWebGL2: false });
  const headingId = `status-heading-${code}`;

  const staticMascot = (
    <img
      alt={config.mascot.alt}
      className={styles.mascotImage}
      decoding="async"
      height={200}
      src={config.mascot.posterSrc}
      width={200}
    />
  );

  return (
    <section aria-labelledby={headingId} className={styles.wrapper} data-theme={config.theme}>
      <div className={styles.matOuter}>
        <div className={styles.matCard}>
          <div aria-hidden="true" className={styles.swatchBar}>
            <span className={styles.swatchSakura} />
            <span className={styles.swatchButter} />
            <span className={styles.swatchSky} />
            <span className={styles.swatchLilac} />
          </div>

          <span aria-hidden="true" className={styles.bracketTl} />
          <span aria-hidden="true" className={styles.bracketTr} />
          <span aria-hidden="true" className={styles.bracketBl} />
          <span aria-hidden="true" className={styles.bracketBr} />

          <CrosshairRow />

          <div className={styles.content}>
            <p className={styles.eyebrow}>
              <img alt="" height={13} src={SITE_ASSETS.accentAstroidStar} width={13} />
              <span>{config.eyebrow}</span>
            </p>

            <div className={styles.mascotStage}>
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
                label={config.mascot.stageLabel}
                renderStage={({ isPlaying, reportError }) => (
                  <HeroMascotVideoStage
                    ariaLabel={config.mascot.stageLabel}
                    isPlaying={isPlaying}
                    onError={reportError}
                    posterSrc={config.mascot.posterSrc}
                    videoSrc={config.mascot.mp4Src}
                    webmSrc={config.mascot.webmSrc}
                  />
                )}
                showControl={false}
                staticFallback={staticMascot}
              />
            </div>

            <div className={styles.copyBlock}>
              <h1 className={styles.heading} id={headingId}>
                <span>{config.headingLead}</span>
                <span className={styles.serifAccent}>{config.headingAccent}</span>
              </h1>
              <p className={styles.description}>{config.description}</p>
            </div>

            <div className={styles.actions}>
              <StatusActionControl
                action={config.primaryAction}
                className={styles.primaryAction}
                onRetry={onRetry}
              />
              <StatusActionControl
                action={config.secondaryAction}
                className={styles.secondaryAction}
                onRetry={onRetry}
              />
            </div>
          </div>

          <CrosshairRow />
        </div>
      </div>

      <StatusTelemetryBar
        canTogglePlayback={stagePlayback.playback.canTogglePlayback}
        code={code}
        isUserPaused={stagePlayback.isUserPaused}
        onTogglePause={stagePlayback.togglePause}
        statusSignal={config.statusSignal}
        theme={config.theme}
      />
    </section>
  );
}

function CrosshairRow() {
  return (
    <div aria-hidden="true" className={styles.crosshairRow}>
      <span className={styles.crosshair} />
      <span className={styles.crosshair} />
    </div>
  );
}

interface StatusActionControlProps {
  readonly action: StatusAction;
  readonly className: string | undefined;
  readonly onRetry?: () => void;
}

function StatusActionControl({ action, className, onRetry }: StatusActionControlProps) {
  switch (action.kind) {
    case 'route':
      return (
        <Link className={className} to={action.to}>
          {action.label}
        </Link>
      );
    case 'retry':
      return (
        <button
          className={className}
          onClick={() => {
            if (onRetry) {
              onRetry();
            } else {
              window.location.reload();
            }
          }}
          type="button"
        >
          {action.label}
        </button>
      );
    case 'external':
      return (
        <a className={className} href={action.href} rel="noreferrer noopener" target="_blank">
          {action.label}
        </a>
      );
    case 'mailto':
      return (
        <a className={className} href={`mailto:${action.email}`}>
          {action.label}
        </a>
      );
  }
}
