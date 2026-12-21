import { lazy, useRef, useState, type PointerEvent } from 'react';
import { SITE_ASSETS } from '../../config/site';
import { isProjectNavigable } from '../../content/projects';
import type { ProjectEntry } from '../../content/types';
import { normalizeRibbonDragOffset } from '../../lib/threeStages';
import { formatSlideFraction, formatTwoDigitNumber, resolveSwipeDelta } from '../../lib/workState';
import { useStagePlayback } from '../../motion/useStagePlayback';
import { StageBoundaryView } from '../motion/WebGLStageBoundary';
import styles from './WorkSliderStage.module.css';

const WorkSliderScene = lazy(() => import('./WorkSliderScene'));

interface WaveLayer {
  readonly src: string;
  readonly height: number;
  readonly topClass: string;
}

const WAVE_LAYERS: readonly WaveLayer[] = [
  { src: SITE_ASSETS.sliderWaves[0], height: 45, topClass: styles.wave1 ?? '' },
  { src: SITE_ASSETS.sliderWaves[1], height: 61, topClass: styles.wave2 ?? '' },
  { src: SITE_ASSETS.sliderWaves[2], height: 77, topClass: styles.wave3 ?? '' },
  { src: SITE_ASSETS.sliderWaves[3], height: 93, topClass: styles.wave4 ?? '' },
  { src: SITE_ASSETS.sliderWaves[4], height: 109, topClass: styles.wave5 ?? '' },
  { src: SITE_ASSETS.sliderWaves[5], height: 125, topClass: styles.wave6 ?? '' },
  { src: SITE_ASSETS.sliderWaves[6], height: 141, topClass: styles.wave7 ?? '' },
  { src: SITE_ASSETS.sliderWaves[7], height: 157, topClass: styles.wave8 ?? '' },
];

export interface WorkSliderStageProps {
  readonly activeProject: ProjectEntry;
  readonly activeIndex: number;
  readonly total: number;
  readonly prevProject: ProjectEntry | undefined;
  readonly prevIndex: number | null;
  readonly nextProject: ProjectEntry | undefined;
  readonly nextIndex: number | null;
  readonly onSelectIndex: (nextIndex: number) => void;
  readonly onStep: (delta: -1 | 1) => void;
}

/**
 * Center slide stage and flanking prev/next peek cards for WorkArchiveSlider,
 * combining a lazy 3D curved exhibition ribbon with live pointer drag/scrub
 * and an automatic 8-layer SVG wavefield fallback.
 */
export function WorkSliderStage({
  activeProject,
  activeIndex,
  total,
  prevProject,
  prevIndex,
  nextProject,
  nextIndex,
  onSelectIndex,
  onStep,
}: WorkSliderStageProps) {
  const drag = useRef<{ id: number; startX: number } | null>(null);
  const [dragOffset, setDragOffset] = useState(0);
  const stagePlayback = useStagePlayback({ requireWebGL2: true });
  const canDrag = total > 1;
  const isNavigable = isProjectNavigable(activeProject);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!canDrag || !event.isPrimary || event.button !== 0 || drag.current) return;
    drag.current = { id: event.pointerId, startX: event.clientX };
    capturePointerSafely(event.currentTarget, event.pointerId);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (drag.current?.id !== event.pointerId) {
      return;
    }

    const deltaPx = event.clientX - drag.current.startX;
    const width = event.currentTarget.clientWidth;
    setDragOffset(normalizeRibbonDragOffset(deltaPx, width));
  };

  const resetDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (drag.current?.id !== event.pointerId) return;
    drag.current = null;
    setDragOffset(0);
    releasePointerSafely(event.currentTarget, event.pointerId);
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (drag.current?.id !== event.pointerId) return;
    const delta = resolveSwipeDelta(drag.current.startX, event.clientX);
    resetDrag(event);
    if (delta !== 0) onStep(delta);
  };

  const staticWavefield = (
    <div aria-hidden="true" className={styles.wavefield}>
      {WAVE_LAYERS.map((wave) => (
        <img
          alt=""
          className={`${styles.waveLayer} ${wave.topClass}`}
          decoding="async"
          height={wave.height}
          key={wave.src}
          src={wave.src}
          width={980}
        />
      ))}
    </div>
  );

  return (
    <div className={styles.stageRow}>
      {prevProject && prevIndex !== null ? (
        <button
          aria-label={`Previous project: ${prevProject.title}`}
          className={styles.peekCard}
          onClick={() => onSelectIndex(prevIndex)}
          type="button"
        >
          <span className={styles.peekLabel}>
            {`${formatTwoDigitNumber(prevIndex + 1)}  ${prevProject.title.toUpperCase()}`}
          </span>
        </button>
      ) : (
        <div aria-hidden="true" className={styles.peekSpacer} />
      )}

      <div
        className={styles.activePlate}
        data-draggable={canDrag}
        onLostPointerCapture={resetDrag}
        onPointerCancel={resetDrag}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
      >
        <span aria-hidden="true" className={styles.gridLine1} />
        <span aria-hidden="true" className={styles.gridLine2} />
        <span aria-hidden="true" className={styles.gridLine3} />

        <div className={styles.stageBackdrop}>
          <StageBoundaryView
            className={styles.stageBoundary}
            controller={stagePlayback}
            label="Interactive 3D work exhibition ribbon"
            renderStage={({ isPlaying }) => (
              <WorkSliderScene
                activeIndex={activeIndex}
                dragOffset={dragOffset}
                isPlaying={isPlaying}
                onSelectIndex={onSelectIndex}
                slideCount={total}
              />
            )}
            showControl={false}
            staticFallback={staticWavefield}
          />
        </div>

        <div className={styles.plateTop}>
          <p className={styles.plateTag}>{formatPlateTag(activeProject, activeIndex, total)}</p>
          <div className={styles.plateControls}>
            {stagePlayback.playback.canTogglePlayback ? (
              <button
                aria-label={
                  stagePlayback.isUserPaused ? 'Play 3D archive ribbon' : 'Pause 3D archive ribbon'
                }
                aria-pressed={stagePlayback.isUserPaused}
                className={styles.pauseButton}
                onClick={(event) => {
                  event.stopPropagation();
                  stagePlayback.togglePause();
                }}
                onPointerDown={(event) => event.stopPropagation()}
                type="button"
              >
                {stagePlayback.isUserPaused ? '[ ▶ PLAY 3D ]' : '[ || PAUSE 3D ]'}
              </button>
            ) : null}
            {canDrag || !isNavigable ? (
              <span className={styles.dragBadge}>
                {isNavigable ? '[ DRAG / SCRUB ]' : '[ COMING SOON ]'}
              </span>
            ) : null}
          </div>
        </div>

        <p className={styles.plateSummary}>{activeProject.summary}</p>
      </div>

      {nextProject && nextIndex !== null ? (
        <button
          aria-label={`Next project: ${nextProject.title}`}
          className={styles.peekCard}
          onClick={() => onSelectIndex(nextIndex)}
          type="button"
        >
          <span className={styles.peekLabel}>
            {`${formatTwoDigitNumber(nextIndex + 1)}  ${nextProject.title.toUpperCase()}`}
          </span>
        </button>
      ) : (
        <div aria-hidden="true" className={styles.peekSpacer} />
      )}
    </div>
  );
}

function formatPlateTag(project: ProjectEntry, activeIndex: number, total: number): string {
  const fraction = formatSlideFraction(activeIndex, total);
  const tagText = project.tags.slice(0, 2).join(' · ').toUpperCase() || project.role.toUpperCase();
  return `${fraction}  //  ${tagText}  ·  ${project.year}`;
}

function capturePointerSafely(element: HTMLElement, pointerId: number): void {
  if (typeof element.setPointerCapture === 'function') {
    element.setPointerCapture(pointerId);
  }
}

function releasePointerSafely(element: HTMLElement, pointerId: number): void {
  if (
    typeof element.hasPointerCapture === 'function' &&
    typeof element.releasePointerCapture === 'function' &&
    element.hasPointerCapture(pointerId)
  ) {
    element.releasePointerCapture(pointerId);
  }
}
