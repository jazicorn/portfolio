import { SITE_META } from '../config/site';
import type { HttpStatusCode, StatusTheme } from '../lib/statusPages';
import styles from './StatusTelemetryBar.module.css';

export interface StatusTelemetryBarProps {
  readonly code: HttpStatusCode;
  readonly theme: StatusTheme;
  readonly statusSignal: string;
  readonly canTogglePlayback: boolean;
  readonly isUserPaused: boolean;
  readonly onTogglePause: () => void;
}

/**
 * Bottom telemetry status rail paired with StatusView, mirroring Figma's
 * Status / Bottom Bar component with an inline playback toggle for animated mascots.
 */
export function StatusTelemetryBar({
  code,
  theme,
  statusSignal,
  canTogglePlayback,
  isUserPaused,
  onTogglePause,
}: StatusTelemetryBarProps) {
  return (
    <div className={styles.bar} data-theme={theme}>
      <div className={styles.inner}>
        <p className={styles.muted}>{`STATUS // ${code}`}</p>
        <p className={styles.active}>
          <span aria-hidden="true" className={styles.signalDot} />
          <span>{statusSignal}</span>
        </p>
        <div className={styles.right}>
          <p className={styles.muted}>{`${SITE_META.title.toUpperCase()}  /  ${code}`}</p>
          {canTogglePlayback ? (
            <>
              <span aria-hidden="true" className={styles.separator}>
                ·
              </span>
              <button
                aria-label={isUserPaused ? 'Play mascot animation' : 'Pause mascot animation'}
                aria-pressed={isUserPaused}
                className={styles.pauseButton}
                onClick={onTogglePause}
                type="button"
              >
                {isUserPaused ? '[ ▶ PLAY ]' : '[ || PAUSE ]'}
              </button>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}
