import { Link } from '@tanstack/react-router';
import { MASCOT_CLIPS } from '../../config/mascotClips';
import { DESTINATION_MATCH, ROUTES, SITE_ASSETS, SITE_CONTACT } from '../../config/site';
import { CopyEmailButton } from '../CopyEmailButton';
import { MascotClipStage } from '../motion/MascotClipStage';
import styles from './HomeContactCta.module.css';

/**
 * Full-bleed Sakura wash closing CTA matching Figma 06 — Closing Contact CTA,
 * flush above the dark footer with peeking mascot and accessible copy-email control.
 */
export function HomeContactCta() {
  return (
    <section aria-labelledby="closing-cta-heading" className={styles.band}>
      <div className={styles.inner}>
        <div className={styles.content}>
          <div className={styles.eyebrowRow}>
            <img alt="" height={14} src={SITE_ASSETS.accentGeoSakura} width={14} />
            <p
              className={styles.eyebrow}
            >{`INQUIRIES // ${SITE_CONTACT.availability.toUpperCase()}`}</p>
          </div>

          <div className={styles.headlineRow}>
            <h2 className={styles.headline} id="closing-cta-heading">
              What are you building? Let’s talk.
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
            <CopyEmailButton className={styles.copyButton} />
            <Link activeOptions={DESTINATION_MATCH} className={styles.formLink} to={ROUTES.contact}>
              {SITE_CONTACT.linkLabel}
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
