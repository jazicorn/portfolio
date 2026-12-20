import { Link } from '@tanstack/react-router';
import { MASCOT_CLIPS } from '../../config/mascotClips';
import { ROUTES, SITE_ASSETS, SITE_CONTACT } from '../../config/site';
import { useCopyEmail } from '../../lib/useCopyEmail';
import { MascotClipStage } from '../motion/MascotClipStage';
import styles from './InfoClosingCta.module.css';

/**
 * Full-bleed Butter Cream wash closing CTA matching Figma 05 — Closing Contact CTA,
 * flush above the dark footer with Tokyo Twin Star accent and peeking mascot.
 */
export function InfoClosingCta() {
  const { isCopied, copyEmail } = useCopyEmail(SITE_CONTACT.email);

  return (
    <section aria-labelledby="info-closing-cta-heading" className={styles.band}>
      <div className={styles.inner}>
        <div className={styles.content}>
          <div className={styles.eyebrowRow}>
            <img alt="" height={14} src={SITE_ASSETS.accentTokyoTwinStar} width={14} />
            <p className={styles.eyebrow}>NEXT STEP // GET IN TOUCH</p>
          </div>

          <div className={styles.headlineRow}>
            <h2 className={styles.headline} id="info-closing-cta-heading">
              <span>Have something in mind? Let’s </span>
              <span className={styles.serifAccent}>talk.</span>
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
            <a className={styles.emailLink} href={`mailto:${SITE_CONTACT.email}`}>
              {SITE_CONTACT.email.toUpperCase()}
            </a>
            <button className={styles.copyButton} onClick={copyEmail} type="button">
              {isCopied ? '[ COPIED ✓ ]' : '[ COPY EMAIL ]'}
            </button>
            <Link className={styles.formLink} to={ROUTES.contact}>
              OPEN CONTACT FORM ↗
            </Link>
            <span aria-live="polite" className={styles.srOnly}>
              {isCopied ? `Copied ${SITE_CONTACT.email} to clipboard.` : ''}
            </span>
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
