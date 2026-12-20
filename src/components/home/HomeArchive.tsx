import { Link } from '@tanstack/react-router';
import { useState } from 'react';
import { ROUTES } from '../../config/site';
import { isProjectNavigable } from '../../content/projects';
import type { ProjectEntry } from '../../content/types';
import { toggleExpandedSlug } from '../../lib/homeState';
import styles from './HomeArchive.module.css';

export interface HomeArchiveProps {
  readonly projects: readonly ProjectEntry[];
}

/**
 * Expandable project index matching Figma 05 — Archive with Sakura wash active highlight
 * and keyboard-accessible disclosure buttons.
 */
export function HomeArchive({ projects }: HomeArchiveProps) {
  const [expandedSlug, setExpandedSlug] = useState<string | null>(
    () => projects[1]?.slug ?? projects[0]?.slug ?? null,
  );

  return (
    <section aria-labelledby="archive-heading" className={styles.section} id="archive">
      <header className={styles.header}>
        <h2 className={styles.heading} id="archive-heading">
          Archive
        </h2>
        <Link className={styles.headerLink} to={ROUTES.work}>
          FULL WORK INDEX ↗
        </Link>
      </header>

      {projects.length === 0 ? (
        <p className={styles.empty}>
          Archived experiments, tooling, and engineering studies will be listed here once published.
        </p>
      ) : (
        <ul className={styles.list}>
          {projects.map((project) => {
            const isExpanded = expandedSlug === project.slug;
            const panelId = `archive-panel-${project.slug}`;

            return (
              <li className={isExpanded ? styles.rowExpanded : styles.row} key={project.slug}>
                <button
                  aria-controls={panelId}
                  aria-expanded={isExpanded}
                  className={styles.rowTrigger}
                  onClick={() => setExpandedSlug((prev) => toggleExpandedSlug(prev, project.slug))}
                  type="button"
                >
                  <span className={styles.year}>{project.year}</span>
                  <span className={isExpanded ? styles.titleExpanded : styles.title}>
                    {project.title}
                  </span>
                  <span className={styles.role}>{project.role.toUpperCase()}</span>
                  <span className={styles.toggleLabel}>
                    {isExpanded ? '−  CLOSE' : '+  EXPAND'}
                  </span>
                </button>

                {isExpanded ? (
                  <div className={styles.panel} id={panelId}>
                    <p className={styles.summary}>{project.summary}</p>
                    <div className={styles.panelMeta}>
                      <span>{`ROLE: ${project.role}`}</span>
                      {project.tags.length > 0 ? (
                        <span>{`STACK: ${project.tags.join(' / ')}`}</span>
                      ) : null}
                      {isProjectNavigable(project) ? (
                        <Link
                          className={styles.caseLink}
                          params={{ slug: project.slug }}
                          to="/work/$slug"
                        >
                          Read case study ↗
                        </Link>
                      ) : (
                        <span className={styles.comingSoonLabel}>CASE STUDY COMING SOON</span>
                      )}
                    </div>
                  </div>
                ) : null}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
