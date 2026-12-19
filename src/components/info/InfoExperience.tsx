import { Link } from '@tanstack/react-router';
import { ROUTES } from '../../config/site';
import { formatExperienceSubtitle, type ExperienceEntry } from '../../content/profile';
import styles from './InfoExperience.module.css';

export interface InfoExperienceProps {
  readonly entries: readonly ExperienceEntry[];
}

/**
 * Hairline-delimited Experience Ledger matching Figma 03 — Experience Ledger
 * with Stepped Editorial Bands backdrop and Butter Cream highlight on the lead role.
 */
export function InfoExperience({ entries }: InfoExperienceProps) {
  return (
    <section aria-labelledby="info-experience-heading" className={styles.section}>
      <div aria-hidden="true" className={styles.steppedMask}>
        <span className={styles.step1} />
        <span className={styles.step2} />
        <span className={styles.step3} />
        <span className={styles.step4} />
      </div>

      <div className={styles.inner}>
        <header className={styles.header}>
          <h2 className={styles.heading} id="info-experience-heading">
            Experience
          </h2>
          <p className={styles.subtitle}>{formatExperienceSubtitle(entries)}</p>
        </header>

        {entries.length === 0 ? (
          <div className={styles.emptyPlate}>
            <p className={styles.emptyEyebrow}>EXPERIENCE LEDGER // IN PREPARATION</p>
            <p className={styles.emptyBody}>
              Verified career history and role notes are being finalized. In the meantime, explore
              selected engineering work or reach out directly.
            </p>
            <div className={styles.emptyLinks}>
              <Link className={styles.emptyLink} to={ROUTES.work}>
                VIEW WORK INDEX ↗
              </Link>
              <Link className={styles.emptyLink} to={ROUTES.contact}>
                DIRECT INQUIRIES ↗
              </Link>
            </div>
          </div>
        ) : (
          <ol className={styles.list} data-motion="stagger">
            {entries.map((entry, index) => {
              const isHighlighted = index === 0 || entry.isCurrent;

              return (
                <li className={isHighlighted ? styles.rowHighlighted : styles.row} key={entry.id}>
                  <span className={styles.period}>{entry.period}</span>
                  <h3 className={styles.role}>{entry.role}</h3>
                  <p className={styles.company}>{entry.company}</p>
                  {entry.stack.length > 0 ? (
                    <p className={styles.stack}>{entry.stack.join(' · ').toUpperCase()}</p>
                  ) : null}
                </li>
              );
            })}
          </ol>
        )}
      </div>
    </section>
  );
}
