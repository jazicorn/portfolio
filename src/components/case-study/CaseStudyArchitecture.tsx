import { Fragment } from 'react';
import { SITE_ASSETS } from '../../config/site';
import type { ProjectArchitecture } from '../../content/types';
import styles from './CaseStudyArchitecture.module.css';

export interface CaseStudyArchitectureProps {
  readonly architecture: ProjectArchitecture;
}

/**
 * Full-bleed obsidian Technical Architecture section matching Figma 03 — Technical Architecture
 * with Precision Viewfinder HUD backdrop, sequential pipeline cards, and engineering highlights.
 */
export function CaseStudyArchitecture({ architecture }: CaseStudyArchitectureProps) {
  if (architecture.stages.length === 0 && architecture.highlights.length === 0) {
    return null;
  }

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

        {architecture.stages.length > 0 ? (
          <ol className={styles.stageRow} data-motion="stagger">
            {architecture.stages.map((stage, index) => {
              const isHighlighted = architecture.stages.length >= 3 && index === 2;

              return (
                <Fragment key={`${stage.label}-${stage.title}`}>
                  <li className={isHighlighted ? styles.stageCardActive : styles.stageCard}>
                    <p className={styles.stageLabel}>{stage.label.toUpperCase()}</p>
                    <h3 className={styles.stageTitle}>{stage.title}</h3>
                    <p className={styles.stageDescription}>{stage.description}</p>
                  </li>
                  {index < architecture.stages.length - 1 ? (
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
