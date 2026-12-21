import { Link } from '@tanstack/react-router';
import { MASCOT_CLIPS } from '../../config/mascotClips';
import { ROUTES, SITE_ASSETS } from '../../config/site';
import { MascotClipStage } from '../motion/MascotClipStage';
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
            <p className={styles.eyebrow}>NEXT DESTINATION // ENGINEERING APPROACH</p>
          </div>

          <div className={styles.headlineRow}>
            <h2 className={styles.headline} id="work-closing-heading">
              <Link className={styles.headlineLink} to={ROUTES.about}>
                <span>Engineering </span>
                <span className={styles.serifAccent}>Approach.</span>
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

        <MascotClipStage
          blendMode="multiply"
          className={styles.peekingMascot}
          dataMotion="parallax-peeking"
          height={180}
          isDecorative
          media={MASCOT_CLIPS.peekingFooter}
          width={180}
        />
      </div>
    </section>
  );
}
