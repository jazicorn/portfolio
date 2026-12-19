import { Link } from '@tanstack/react-router';
import { ROUTES, SITE_ASSETS } from '../../config/site';
import styles from './WorkClosingBand.module.css';

/**
 * Full-bleed Powder Sky wash closing hand-off band flush above the dark footer,
 * matching Figma 06 — Next Case Study Hand-Off with Aperture Ring accent and peeking mascot.
 */
export function WorkClosingBand() {
  return (
    <section aria-labelledby="work-closing-heading" className={styles.band}>
      <div className={styles.inner}>
        <div className={styles.content}>
          <div className={styles.eyebrowRow}>
            <img alt="" height={13} src={SITE_ASSETS.accentApertureRing} width={13} />
            <p className={styles.eyebrow}>NEXT DESTINATION // STUDIO PRACTICE</p>
          </div>

          <div className={styles.headlineRow}>
            <h2 className={styles.headline} id="work-closing-heading">
              <Link className={styles.headlineLink} to={ROUTES.about}>
                <span>Studio </span>
                <span className={styles.serifAccent}>Practice.</span>
              </Link>
            </h2>
            <img
              alt=""
              className={styles.arrowAccent}
              height={44}
              src={SITE_ASSETS.accentArrowNe}
              width={44}
            />
          </div>

          <div className={styles.actionRow}>
            <Link className={styles.secondaryLink} to={ROUTES.about}>
              CAPABILITIES &amp; BACKGROUND ↗
            </Link>
            <Link className={styles.secondaryLink} to={ROUTES.contact}>
              DIRECT INQUIRIES ↗
            </Link>
          </div>
        </div>

        <img
          alt=""
          className={styles.peekingMascot}
          data-motion="parallax-peeking"
          decoding="async"
          height={180}
          loading="lazy"
          src={SITE_ASSETS.mascotPeekingFooter}
          width={180}
        />
      </div>
    </section>
  );
}
