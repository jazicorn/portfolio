import { Fragment, lazy, useState } from 'react';
import { SITE_ASSETS } from '../../config/site';
import type { ProjectArchitecture, ProjectArchitectureStage } from '../../content/types';
import { useStagePlayback } from '../../motion/useStagePlayback';
import { StageBoundaryView } from '../motion/WebGLStageBoundary';
import styles from './CaseStudyArchitecture.module.css';

const ArchitectureStackScene = lazy(() => import('./ArchitectureStackScene'));

export interface CaseStudyArchitectureProps {
  readonly architecture: ProjectArchitecture;
}

/**
 * Full-bleed obsidian Technical Architecture section matching Figma 03 — Technical Architecture
 * with Precision Viewfinder HUD backdrop, interactive 3D layer stack, sequential pipeline cards,
 * and engineering highlights.
 */
export function CaseStudyArchitecture({ architecture }: CaseStudyArchitectureProps) {
  const stageCount = architecture.stages.length;
  const defaultIndex = stageCount >= 3 ? 2 : 0;
  const [activeIndex, setActiveIndex] = useState(defaultIndex);
  const stagePlayback = useStagePlayback({ deferUntilNear: true });

  if (stageCount === 0 && architecture.highlights.length === 0) {
    return null;
  }

  const safeActiveIndex = stageCount > 0 ? Math.min(activeIndex, stageCount - 1) : 0;
  const activeStage = architecture.stages[safeActiveIndex];

  return (
    <section aria-labelledby="case-architecture-heading" className={styles.band}>
      <div aria-hidden="true" className={styles.viewfinderMask}>
        <span className={styles.axisHorizontal} />
        <span className={styles.axisVertical} />
        <span className={styles.reticleBox} />
        <span className={styles.rulerTop} />
        <span className={styles.rulerLeft} />
      </div>

      <div className={styles.inner}>
        <header className={styles.header}>
          <h2 className={styles.heading} id="case-architecture-heading">
            System Architecture
          </h2>

          {architecture.subtitle ? (
            <div className={styles.subtitleRow}>
              <img alt="" height={14} src={SITE_ASSETS.accentApertureRingDark} width={14} />
              <p className={styles.subtitle}>{architecture.subtitle.toUpperCase()}</p>
            </div>
          ) : null}
        </header>

        {stageCount > 0 ? (
          <div className={styles.stackFrame}>
            <div className={styles.stackHud}>
              <p className={styles.stackReadout} id="architecture-readout">
                {activeStage
                  ? `${activeStage.label.toUpperCase()}  //  ${activeStage.title.toUpperCase()}`
                  : 'ISOMETRIC STACK'}
              </p>
              {stagePlayback.playback.canTogglePlayback ? (
                <div className={styles.stackControls}>
                  <span className={styles.stackHint}>[ DRAG TO ORBIT · CLICK LAYER ]</span>
                  <button
                    aria-label={
                      stagePlayback.isUserPaused
                        ? 'Play 3D architecture stack'
                        : 'Pause 3D architecture stack'
                    }
                    aria-pressed={stagePlayback.isUserPaused}
                    className={styles.stackPauseButton}
                    onClick={stagePlayback.togglePause}
                    type="button"
                  >
                    {stagePlayback.isUserPaused ? '[ ▶ PLAY ]' : '[ || PAUSE ]'}
                  </button>
                </div>
              ) : null}
            </div>

            <StageBoundaryView
              className={styles.stackBoundary}
              controller={stagePlayback}
              label="System architecture layer stack"
              renderStage={({ isPlaying }) => (
                <ArchitectureStackScene
                  activeIndex={safeActiveIndex}
                  isPlaying={isPlaying}
                  onSelectIndex={setActiveIndex}
                  stageCount={stageCount}
                />
              )}
              showControl={false}
              staticFallback={
                <StaticArchitectureStack activeStage={activeStage} stages={architecture.stages} />
              }
            />
          </div>
        ) : null}

        {stageCount > 0 ? (
          <ol className={styles.stageRow} data-motion="stagger">
            {architecture.stages.map((stage, index) => {
              const isHighlighted = index === safeActiveIndex;

              return (
                <Fragment key={`${stage.label}-${stage.title}`}>
                  <li className={styles.stageItem}>
                    <button
                      aria-pressed={isHighlighted}
                      className={isHighlighted ? styles.stageCardActive : styles.stageCard}
                      onClick={() => setActiveIndex(index)}
                      onMouseEnter={() => setActiveIndex(index)}
                      type="button"
                    >
                      <span className={styles.stageLabel}>{stage.label.toUpperCase()}</span>
                      <span className={styles.stageTitle}>{stage.title}</span>
                      <span className={styles.stageDescription}>{stage.description}</span>
                    </button>
                  </li>
                  {index < stageCount - 1 ? (
                    <li aria-hidden="true" className={styles.stageConnector}>
                      →
                    </li>
                  ) : null}
                </Fragment>
              );
            })}
          </ol>
        ) : null}

        {architecture.highlights.length > 0 ? (
          <ul className={styles.highlightGrid}>
            {architecture.highlights.map((item) => (
              <li className={styles.highlightItem} key={item.title}>
                <h3 className={styles.highlightTitle}>{item.title}</h3>
                <p className={styles.highlightDescription}>{item.description}</p>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}

interface StaticArchitectureStackProps {
  readonly stages: readonly ProjectArchitectureStage[];
  readonly activeStage: ProjectArchitectureStage | undefined;
}

/** Paint from the bottom up so each layer covers the rear edge of the layer below it. */
function StaticArchitectureStack({ stages, activeStage }: StaticArchitectureStackProps) {
  return (
    <div aria-labelledby="architecture-readout" className={styles.stageFallback} role="img">
      {stages.toReversed().map((stage) => (
        <span
          className={styles.slab}
          data-active={stage === activeStage}
          key={`${stage.label}-${stage.title}`}
        />
      ))}
    </div>
  );
}
