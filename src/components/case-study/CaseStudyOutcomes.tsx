import type { ProjectOutcome } from '../../content/types';
import styles from './CaseStudyOutcomes.module.css';

export interface CaseStudyOutcomesProps {
  readonly outcomes: readonly ProjectOutcome[];
}

/**
 * Hairline-delimited Engineering Outcomes ledger matching Figma 05 — Engineering Outcomes,
 * with Powder Sky wash highlighting the lead outcome row.
 */
export function CaseStudyOutcomes({ outcomes }: CaseStudyOutcomesProps) {
  if (outcomes.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="case-outcomes-heading" className={styles.section}>
      <header className={styles.header}>
        <h2 className={styles.heading} id="case-outcomes-heading">
          Engineering Outcomes
        </h2>
        <p className={styles.subtitle}>VERIFIED PRODUCTION TAKEAWAYS</p>
      </header>

      <ul className={styles.list} data-motion="stagger">
        {outcomes.map((outcome, index) => (
          <li
            className={index === 0 ? styles.rowHighlighted : styles.row}
            key={`${outcome.category}-${outcome.title}`}
          >
            <p className={styles.category}>{outcome.category.toUpperCase()}</p>
            <h3 className={styles.title}>{outcome.title}</h3>
            <p className={styles.detail}>{outcome.detail}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
