import { SITE_ASSETS } from '../../config/site';
import type { PrincipleItem } from '../../content/profile';
import styles from './InfoPrinciples.module.css';

export interface InfoPrinciplesProps {
  readonly principles: readonly PrincipleItem[];
}

/**
 * Full-bleed obsidian Principles band matching Figma 02 — Principles
 * with corner crosshairs, Astroid Star accent, and three top-bordered columns.
 */
export function InfoPrinciples({ principles }: InfoPrinciplesProps) {
  if (principles.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="info-principles-heading" className={styles.band}>
      <div className={styles.inner}>
        <div aria-hidden="true" className={styles.crosshairRow}>
          <span className={styles.crosshair} />
          <span className={styles.crosshair} />
        </div>

        <header className={styles.eyebrowRow}>
          <img alt="" height={13} src={SITE_ASSETS.accentAstroidStar} width={13} />
          <h2 className={styles.eyebrow} id="info-principles-heading">
            PRINCIPLES // HOW I BUILD
          </h2>
        </header>

        <ul className={styles.grid} data-motion="stagger">
          {principles.map((item) => (
            <li className={styles.column} key={item.id}>
              <h3 className={styles.title}>
                <span className={styles.titleLine}>{item.titleLines[0]}</span>
                <span className={styles.titleLine}>{item.titleLines[1]}</span>
              </h3>
              <p className={styles.description}>{item.description}</p>
            </li>
          ))}
        </ul>

        <div aria-hidden="true" className={styles.crosshairRow}>
          <span className={styles.crosshair} />
          <span className={styles.crosshair} />
        </div>
      </div>
    </section>
  );
}
