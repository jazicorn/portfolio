import type { ProjectFigure } from '../../content/types';
import styles from './CaseStudyGallery.module.css';

export interface CaseStudyGalleryProps {
  readonly figures: readonly ProjectFigure[];
}

/**
 * Asymmetric secondary visual plate showcase matching Figma 04 — Secondary Visuals / FIG. 02 & FIG. 03.
 */
export function CaseStudyGallery({ figures }: CaseStudyGalleryProps) {
  if (figures.length === 0) {
    return null;
  }

  return (
    <section aria-label="Secondary project visuals" className={styles.section}>
      <ul className={styles.grid} data-motion="stagger">
        {figures.map((figure, index) => {
          const isWide = index % 2 === 0;
          const isDark = figure.tone === 'dark';

          return (
            <li className={isWide ? styles.itemWide : styles.itemNarrow} key={figure.id}>
              <figure className={styles.figure}>
                <div className={isDark ? styles.plateDark : styles.plateLight}>
                  <p className={styles.plateLabel}>{figure.label.toUpperCase()}</p>

                  {figure.src ? (
                    <img
                      alt={figure.alt ?? figure.caption}
                      className={styles.image}
                      decoding="async"
                      height={figure.height ?? 428}
                      loading="lazy"
                      src={figure.src}
                      width={figure.width ?? (isWide ? 764 : 512)}
                    />
                  ) : (
                    <p className={styles.plateNote}>{figure.caption}</p>
                  )}
                </div>

                <figcaption className={styles.caption}>{figure.caption}</figcaption>
              </figure>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
