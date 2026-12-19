import type { ProjectSection } from '../../content/types';
import { splitHeadingAccent } from '../../lib/caseStudy';
import styles from './CaseStudyNarrative.module.css';

export interface CaseStudyNarrativeProps {
  readonly sections: readonly ProjectSection[];
}

/**
 * Two-column editorial narrative sections matching Figma 02 — Narrative / Problem & Approach.
 */
export function CaseStudyNarrative({ sections }: CaseStudyNarrativeProps) {
  if (sections.length === 0) {
    return null;
  }

  return (
    <div className={styles.wrapper}>
      {sections.map((section, index) => {
        const headingParts = splitHeadingAccent(section.heading, section.accentWord);
        const headingId = `case-narrative-${index}`;

        return (
          <section aria-labelledby={headingId} className={styles.section} key={section.heading}>
            <div className={styles.headingColumn}>
              {section.eyebrow ? (
                <p className={styles.eyebrow}>{section.eyebrow.toUpperCase()}</p>
              ) : null}
              <h2 className={styles.heading} id={headingId}>
                <span>{headingParts.before}</span>
                {headingParts.accent ? (
                  <span className={styles.serifAccent}>{headingParts.accent}</span>
                ) : null}
                <span>{headingParts.after}</span>
              </h2>
            </div>

            <div className={styles.bodyColumn}>
              {section.paragraphs.map((paragraph, paragraphIndex) => (
                <p
                  className={paragraphIndex === 0 ? styles.leadParagraph : styles.bodyParagraph}
                  key={paragraph}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
