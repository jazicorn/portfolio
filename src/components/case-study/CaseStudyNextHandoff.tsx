import { Link } from '@tanstack/react-router';
import { MASCOT_CLIPS } from '../../config/mascotClips';
import { DESTINATION_MATCH, ROUTES, SITE_ASSETS } from '../../config/site';
import type { ProjectEntry } from '../../content/types';
import { formatProjectIndex } from '../../lib/homeState';
import { MascotClipStage } from '../motion/MascotClipStage';
import styles from './CaseStudyNextHandoff.module.css';

export interface CaseStudyNextHandoffProps {
  readonly nextProject: ProjectEntry | null;
  readonly nextCaseIndex: number | null;
}

/**
 * Full-bleed Powder Sky wash closing band matching Figma 06 — Next Case Study Hand-Off,
 * flush above the dark footer with peeking mascot and architectural preview frame.
 */
export function CaseStudyNextHandoff({ nextProject, nextCaseIndex }: CaseStudyNextHandoffProps) {
  return (
    <section aria-labelledby="next-case-heading" className={styles.band}>
      <div className={styles.inner}>
        <div className={styles.row}>
          <div className={styles.invitation}>
            <div className={styles.eyebrowRow}>
              <img alt="" height={13} src={SITE_ASSETS.accentApertureRing} width={13} />
              <p className={styles.eyebrow}>
                {nextProject && nextCaseIndex !== null
                  ? `NEXT CASE  //  ${formatProjectIndex(nextCaseIndex)}  ·  ${nextProject.year}`
                  : 'END OF INDEX  //  CONTINUE EXPLORING'}
              </p>
            </div>

            {nextProject ? (
              <div className={styles.headlineRow}>
                <h2 className={styles.headline} id="next-case-heading">
                  <Link
                    className={styles.headlineLink}
                    params={{ slug: nextProject.slug }}
                    to="/work/$slug"
                  >
                    {nextProject.title}
                  </Link>
                </h2>
                <img
                  alt=""
                  className={styles.arrowAccent}
                  height={44}
                  src={SITE_ASSETS.accentArrowNe}
                  width={44}
                />
              </div>
            ) : (
              <div className={styles.headlineRow}>
                <h2 className={styles.headline} id="next-case-heading">
                  <Link
                    activeOptions={DESTINATION_MATCH}
                    className={styles.headlineLink}
                    to={ROUTES.work}
                  >
                    All Works
                  </Link>
                </h2>
                <img
                  alt=""
                  className={styles.arrowAccent}
                  height={44}
                  src={SITE_ASSETS.accentArrowNe}
                  width={44}
                />
              </div>
            )}

            <div className={styles.actionRow}>
              <Link
                activeOptions={DESTINATION_MATCH}
                className={styles.secondaryLink}
                to={ROUTES.work}
              >
                ALL WORK INDEX ↗
              </Link>
              <Link
                activeOptions={DESTINATION_MATCH}
                className={styles.secondaryLink}
                to={ROUTES.contact}
              >
                DIRECT INQUIRIES ↗
              </Link>
            </div>
          </div>

          {nextProject ? (
            <Link
              aria-label={`Open ${nextProject.title} case study`}
              className={styles.previewFrame}
              params={{ slug: nextProject.slug }}
              to="/work/$slug"
            >
              {nextProject.heroMedia?.src ? (
                <img
                  alt=""
                  className={styles.previewImage}
                  decoding="async"
                  height={156}
                  src={nextProject.heroMedia.src}
                  width={240}
                />
              ) : (
                <span aria-hidden="true" className={styles.monolithBars}>
                  <span className={styles.barDark} />
                  <span className={styles.barMid} />
                  <span className={styles.barLight} />
                </span>
              )}
            </Link>
          ) : null}
        </div>

        <MascotClipStage
          blendMode="multiply"
          className={styles.peekingMascot}
          dataMotion="parallax-peeking"
          height={180}
          isDecorative
          media={MASCOT_CLIPS.peekingFooter}
          width={180}
        />
      </div>
    </section>
  );
}
