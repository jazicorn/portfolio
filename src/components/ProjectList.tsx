import { Link } from '@tanstack/react-router';
import type { ProjectEntry } from '../content/types';
import styles from './ProjectList.module.css';

export interface ProjectListProps {
  readonly projects: readonly ProjectEntry[];
  readonly emptyMessage: string;
  readonly headingLevel?: 'h2' | 'h3';
}

/**
 * Renders a semantic list of portfolio project summaries or a truthful empty state.
 */
export function ProjectList({ projects, emptyMessage, headingLevel = 'h2' }: ProjectListProps) {
  if (projects.length === 0) {
    return <p className={styles.empty}>{emptyMessage}</p>;
  }

  const HeadingTag = headingLevel;

  return (
    <ul className={styles.list}>
      {projects.map((project) => (
        <li className={styles.item} key={project.slug}>
          <article className={styles.card}>
            <div className={styles.meta}>
              <span>{project.year}</span>
              <span>{project.role}</span>
            </div>
            <HeadingTag className={styles.title}>
              <Link className={styles.link} params={{ slug: project.slug }} to="/work/$slug">
                {project.title}
              </Link>
            </HeadingTag>
            <p className={styles.summary}>{project.summary}</p>
            {project.tags.length > 0 ? (
              <ul aria-label="Technologies" className={styles.tags}>
                {project.tags.map((tag) => (
                  <li className={styles.tag} key={tag}>
                    {tag}
                  </li>
                ))}
              </ul>
            ) : null}
          </article>
        </li>
      ))}
    </ul>
  );
}
