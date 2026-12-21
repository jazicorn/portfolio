import styles from './HomeManifesto.module.css';

/**
 * Full-bleed obsidian manifesto section matching Figma 02 — Manifesto.
 */
export function HomeManifesto() {
  return (
    <section
      aria-labelledby="manifesto-heading"
      className={styles.manifesto}
      id="manifesto"
      tabIndex={-1}
    >
      <div aria-hidden="true" className={styles.gridOverlay}>
        <span className={styles.horizontalRule} />
        <span className={styles.verticalRule} />
        <span className={styles.crosshair} data-pos="tl" />
        <span className={styles.crosshair} data-pos="tr" />
        <span className={styles.crosshair} data-pos="bl" />
        <span className={styles.crosshair} data-pos="br" />
      </div>

      <div className={styles.inner} data-motion="reveal">
        <p className={styles.eyebrow}>JAZICORN // DEVELOPER TOOLS &amp; PLATFORM SYSTEMS</p>
        <h2 className={styles.statement} id="manifesto-heading">
          <span className={styles.statementLine}>Thinking in systems.</span>
          <span className={styles.statementLine}>Building with care.</span>
        </h2>
        <p className={styles.supporting}>
          I care about how software works, how it feels, and how easily someone else can build on
          it.
        </p>
      </div>
    </section>
  );
}
