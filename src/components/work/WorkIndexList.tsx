import { Link } from '@tanstack/react-router';
import { useState } from 'react';
import { isProjectNavigable } from '../../content/projects';
import type { ProjectEntry } from '../../content/types';
import { toggleExpandedSlug } from '../../lib/homeState';
import { formatSlideDescription } from '../../lib/workState';
import { WorkEmptyState } from './WorkEmptyState';
import styles from './WorkIndexList.module.css';

export interface WorkIndexListProps {
  readonly projects: readonly ProjectEntry[];
  readonly activeTag: string | null;
  readonly onResetFilter: () => void;
  readonly onOpenSliderAt: (index: number) => void;
}

/**
 * Expandable project index ledger using the Work route's Powder Sky active highlight
 * and keyboard-accessible disclosure rows.
 */
export function WorkIndexList({
  projects,
  activeTag,
  onResetFilter,
  onOpenSliderAt,
}: WorkIndexListProps) {
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);

  return (
    <section aria-label="Projects ledger" className={styles.section}>
      {projects.length === 0 ? (
        <WorkEmptyState activeTag={activeTag} onResetFilter={onResetFilter} />
      ) : (
        <ul className={styles.list}>
          {projects.map((project, index) => {
            const isExpanded = expandedSlug === project.slug;
            const panelId = `work-index-panel-${project.slug}`;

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

                <div hidden={!isExpanded} id={panelId}>
                  {isExpanded ? (
                    <div className={styles.panel}>
                      <p className={styles.summary}>{project.summary}</p>
                      <div className={styles.panelMeta}>
                        <span>{`ROLE: ${project.role}`}</span>
                        {project.tags.length > 0 ? (
                          <span>{`STACK: ${project.tags.join(' / ')}`}</span>
                        ) : null}
                        <button
                          aria-haspopup="dialog"
                          aria-label={`Open in slider: ${formatSlideDescription(project.title, index, projects.length)}`}
                          className={styles.sliderAction}
                          onClick={() => onOpenSliderAt(index)}
                          type="button"
                        >
                          [ OPEN IN SLIDER ]
                        </button>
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
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
