import { Link } from '@tanstack/react-router';
import { ROUTES } from '../../config/site';
import styles from './WorkEmptyState.module.css';

export interface WorkEmptyStateProps {
  readonly activeTag: string | null;
  readonly onResetFilter: () => void;
}

/**
 * Truthful empty plate shown on Work Index views when no published projects exist
 * or when the active topic filter has zero matches.
 */
export function WorkEmptyState({ activeTag, onResetFilter }: WorkEmptyStateProps) {
  if (activeTag) {
    return (
      <div className={styles.plate}>
        <p className={styles.eyebrow}>{`FILTER // ${activeTag.toUpperCase()}`}</p>
        <p className={styles.body}>
          No published projects match this topic yet. Clear the active filter to view the full
          catalog.
        </p>
        <button className={styles.action} onClick={onResetFilter} type="button">
          [ SHOW ALL WORK ]
        </button>
      </div>
    );
  }

  return (
    <div className={styles.plate}>
      <p className={styles.eyebrow}>WORK ARCHIVE // IN PREPARATION</p>
      <p className={styles.body}>
        Selected engineering case studies and interactive builds are being finalized and will
        populate this index automatically once published.
      </p>
      <div className={styles.links}>
        <Link className={styles.link} to={ROUTES.about}>
          READ STUDIO PRACTICE ↗
        </Link>
        <Link className={styles.link} to={ROUTES.contact}>
          DIRECT INQUIRIES ↗
        </Link>
      </div>
    </div>
  );
}
