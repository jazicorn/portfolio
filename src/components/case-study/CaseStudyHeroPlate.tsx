import type { ProjectEntry, ProjectLink } from '../../content/types';
import { formatExternalHostLabel } from '../../lib/caseStudy';
import styles from './CaseStudyHeroPlate.module.css';

export interface CaseStudyHeroPlateProps {
  readonly project: ProjectEntry;
  readonly liveLink: ProjectLink | undefined;
}

/**
 * Gallery Mat Cutout hero frame matching Figma 01.0 + 01.5, rendering either verified
 * project imagery or a truthful dark specification plate with FIG. 01 caption bar.
 */
export function CaseStudyHeroPlate({ project, liveLink }: CaseStudyHeroPlateProps) {
  const heroCaption = project.heroMedia?.caption ?? project.summary;
  const heroLabel = project.heroMedia?.label ?? `FIG. 01  //  ${project.title.toUpperCase()}`;

  return (
    <figure className={styles.figure}>
      <div className={styles.galleryMat}>
        <span aria-hidden="true" className={styles.bracketTl} />
        <span aria-hidden="true" className={styles.bracketTr} />
        <span aria-hidden="true" className={styles.bracketBl} />
        <span aria-hidden="true" className={styles.bracketBr} />
        <span aria-hidden="true" className={styles.tickTop} />
        <span aria-hidden="true" className={styles.tickBottom} />

        {project.heroMedia?.src ? (
          <div className={styles.mediaPlate}>
            <img
              alt={project.heroMedia.alt ?? `${project.title} visual overview`}
              className={styles.heroImage}
              decoding="async"
              fetchPriority="high"
              height={project.heroMedia.height ?? 608}
              src={project.heroMedia.src}
              width={project.heroMedia.width ?? 1312}
            />
          </div>
        ) : (
          <div className={styles.specPlate}>
            <div className={styles.specHeader}>
              <span className={styles.specLabel}>{heroLabel}</span>
              <span className={styles.specLabel}>{`${project.year}  ·  CASE STUDY`}</span>
            </div>

            <div className={styles.specCard}>
              <p className={styles.specCardTitle}>{`${project.title.toUpperCase()}  //  SPEC`}</p>
              <dl className={styles.specRows}>
                <div className={styles.specRow}>
                  <dt>ROLE</dt>
                  <dd>{project.role}</dd>
                </div>
                <div className={styles.specRow}>
                  <dt>YEAR</dt>
                  <dd>{project.year}</dd>
                </div>
                {project.tags.length > 0 ? (
                  <div className={styles.specRow}>
                    <dt>STACK</dt>
                    <dd>{project.tags.join(' · ')}</dd>
                  </div>
                ) : null}
              </dl>
            </div>
          </div>
        )}
      </div>

      <figcaption className={styles.captionBar}>
        <span className={styles.captionText}>{`FIG. 01 — ${heroCaption}`}</span>
        {liveLink ? (
          <a
            className={styles.captionHost}
            href={liveLink.href}
            rel={liveLink.href.startsWith('https://') ? 'noopener noreferrer' : undefined}
            target={liveLink.href.startsWith('https://') ? '_blank' : undefined}
          >
            {`${formatExternalHostLabel(liveLink.href, liveLink.label)}  ↗`}
          </a>
        ) : null}
      </figcaption>
    </figure>
  );
}
