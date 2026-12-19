import { Link } from '@tanstack/react-router';
import { ROUTES } from '../../config/site';
import type { ProjectEntry } from '../../content/types';
import { formatProjectIndex } from '../../lib/homeState';
import { formatWorkCountLabel } from '../../lib/navigation';
import styles from './HomeSelectedWorks.module.css';

export interface HomeSelectedWorksProps {
  readonly projects: readonly ProjectEntry[];
}

/**
 * Full-bleed Selected Works showcase with Japanese Shoji Aperture architectural mask
 * matching Figma 03 — Selected Works, wired to live featured portfolio projects.
 */
export function HomeSelectedWorks({ projects }: HomeSelectedWorksProps) {
  return (
    <section aria-labelledby="selected-works-heading" className={styles.section}>
      <div aria-hidden="true" className={styles.shojiMask}>
        <span className={styles.shojiPanelTop} />
        <span className={styles.shojiPanelBottom} />
        <span className={styles.shojiRuleV1} />
        <span className={styles.shojiRuleV2} />
        <span className={styles.shojiRuleH} />
        <span className={styles.shojiDot} />
      </div>

      <div className={styles.inner}>
        <header className={styles.header}>
          <h2 className={styles.heading} id="selected-works-heading">
            Selected Works
          </h2>
          <div className={styles.headerMeta}>
            <span>{formatWorkCountLabel(projects.length).toUpperCase()}</span>
            <Link className={styles.allWorkLink} to={ROUTES.work}>
              VIEW ALL WORK ↗
            </Link>
          </div>
        </header>

        {projects.length === 0 ? (
          <div className={styles.emptyPlate}>
            <p className={styles.emptyEyebrow}>SELECTED WORKS // IN PREPARATION</p>
            <p className={styles.emptyBody}>
              Case studies are currently being authored and will appear here automatically once
              published.
            </p>
            <Link className={styles.emptyLink} to={ROUTES.work}>
              Open work archive ↗
            </Link>
          </div>
        ) : (
          <ul className={styles.grid} data-motion="stagger">
            {projects.map((project, index) => {
              const isDarkPlate = index % 2 === 0;
              const isLeadCard = index === 0 || index === 3;

              return (
                <li className={isLeadCard ? styles.itemWide : styles.itemNarrow} key={project.slug}>
                  <article className={styles.card}>
                    <Link
                      className={isDarkPlate ? styles.plateDark : styles.plateLight}
                      params={{ slug: project.slug }}
                      to="/work/$slug"
                    >
                      <span className={styles.plateTag}>
                        {`FIG. ${formatProjectIndex(index)} // ${project.role.toUpperCase()}`}
                      </span>
                      <span className={styles.plateSummary}>{project.summary}</span>
                      <span className={styles.viewCasePill}>[ VIEW CASE ]</span>
                    </Link>

                    <div className={styles.captionRow}>
                      <Link
                        className={styles.captionTitle}
                        params={{ slug: project.slug }}
                        to="/work/$slug"
                      >
                        {`${formatProjectIndex(index)}  ${project.title}`}
                      </Link>
                      <span className={styles.captionYear}>{`${project.year} ↗`}</span>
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
