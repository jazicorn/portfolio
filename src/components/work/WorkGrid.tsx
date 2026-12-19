import { Link } from '@tanstack/react-router';
import type { ProjectEntry } from '../../content/types';
import { formatProjectIndex } from '../../lib/homeState';
import { WorkEmptyState } from './WorkEmptyState';
import styles from './WorkGrid.module.css';

export interface WorkGridProps {
  readonly projects: readonly ProjectEntry[];
  readonly activeTag: string | null;
  readonly onResetFilter: () => void;
  readonly onOpenSliderAt: (index: number) => void;
}

/**
 * Asymmetric 12-column Work Index showcase grid with Japanese Shoji backdrop,
 * alternating obsidian and light plates, and truthful empty states.
 */
export function WorkGrid({ projects, activeTag, onResetFilter, onOpenSliderAt }: WorkGridProps) {
  return (
    <section aria-label="Projects showcase" className={styles.section}>
      <div aria-hidden="true" className={styles.shojiMask}>
        <span className={styles.shojiPanelTop} />
        <span className={styles.shojiPanelBottom} />
        <span className={styles.shojiRuleV1} />
        <span className={styles.shojiRuleV2} />
        <span className={styles.shojiRuleH} />
      </div>

      <div className={styles.inner}>
        {projects.length === 0 ? (
          <WorkEmptyState activeTag={activeTag} onResetFilter={onResetFilter} />
        ) : (
          <ul className={styles.grid} data-motion="stagger">
            {projects.map((project, index) => {
              const isDarkPlate = index % 2 === 0;
              const isWideCard = index % 3 === 0;

              return (
                <li className={isWideCard ? styles.itemWide : styles.itemNarrow} key={project.slug}>
                  <article className={styles.card}>
                    <Link
                      className={isDarkPlate ? styles.plateDark : styles.plateLight}
                      params={{ slug: project.slug }}
                      to="/work/$slug"
                    >
                      <span className={styles.plateTag}>
                        {`FIG. ${formatProjectIndex(index)} // ${project.role.toUpperCase()}`}
                      </span>

                      <div className={styles.plateBody}>
                        <p className={styles.plateSummary}>{project.summary}</p>
                        {project.tags.length > 0 ? (
                          <p className={styles.plateStack}>{project.tags.join(' · ')}</p>
                        ) : null}
                      </div>

                      <span className={styles.viewCasePill}>[ VIEW CASE ]</span>
                    </Link>

                    <div className={styles.captionRow}>
                      <h2 className={styles.captionHeading}>
                        <Link
                          className={styles.captionTitle}
                          params={{ slug: project.slug }}
                          to="/work/$slug"
                        >
                          {`${formatProjectIndex(index)}  ${project.title}`}
                        </Link>
                      </h2>

                      <div className={styles.captionMeta}>
                        <button
                          className={styles.sliderJump}
                          onClick={() => onOpenSliderAt(index)}
                          type="button"
                        >
                          [ SLIDER ]
                        </button>
                        <span className={styles.captionYear}>{`${project.year} ↗`}</span>
                      </div>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
