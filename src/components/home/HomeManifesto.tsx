import { SITE_ASSETS } from '../../config/site';
import styles from './HomeManifesto.module.css';

/**
 * Full-bleed obsidian manifesto section matching Figma 02 — Manifesto.
 */
export function HomeManifesto() {
  return (
    <section aria-labelledby="manifesto-heading" className={styles.manifesto} id="manifesto">
      <div aria-hidden="true" className={styles.gridOverlay}>
        <span className={styles.horizontalRule} />
        <span className={styles.verticalRule} />
        <span className={styles.crosshair} data-pos="tl" />
        <span className={styles.crosshair} data-pos="tr" />
        <span className={styles.crosshair} data-pos="bl" />
        <span className={styles.crosshair} data-pos="br" />
      </div>

      <div className={styles.inner} data-motion="reveal">
        <img alt="" height={18} src={SITE_ASSETS.accentAstroidStar} width={18} />
        <p className={styles.eyebrow}>JAZICORN // SYSTEMS &amp; INTERACTIVE ENGINEERING</p>
        <h2 className={styles.statement} id="manifesto-heading">
          <span className={styles.statementLine}>Thinking in systems.</span>
          <span className={styles.statementLine}>
            Building with <span className={styles.serifAccent}>care.</span>
          </span>
        </h2>
        <p className={styles.supporting}>
          Focused on resilient front-end architecture, strict performance budgets, and deliberate
          visual craft.
        </p>
      </div>
    </section>
  );
}
