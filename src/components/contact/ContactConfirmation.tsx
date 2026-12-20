import { Link } from '@tanstack/react-router';
import { useEffect, useRef } from 'react';
import { MASCOT_CLIPS } from '../../config/mascotClips';
import { ROUTES, SITE_ASSETS, SITE_META } from '../../config/site';
import type { ContactDeliveryMode, ContactSubmission } from '../../lib/contactForm';
import { useEasternTime } from '../../lib/useEasternTime';
import { MascotClipStage } from '../motion/MascotClipStage';
import styles from './ContactConfirmation.module.css';

export interface ContactConfirmationProps {
  readonly submission: ContactSubmission;
  readonly deliveryMode: ContactDeliveryMode;
  readonly onReset: () => void;
}

/**
 * Sent Confirmation state matching Figma 05 — State / Sent Confirmation (56:113),
 * framed inside a Gallery Mat Cutout card with Tokyo Twin Star accent and Lilac status bar.
 */
export function ContactConfirmation({
  submission,
  deliveryMode,
  onReset,
}: ContactConfirmationProps) {
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const easternTime = useEasternTime();

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <section aria-labelledby="contact-confirmed-heading" className={styles.wrapper}>
      <div className={styles.matOuter}>
        <div className={styles.matCard}>
          <div aria-hidden="true" className={styles.swatchBar}>
            <span className={styles.swatchSakura} />
            <span className={styles.swatchButter} />
            <span className={styles.swatchSky} />
            <span className={styles.swatchLilac} />
          </div>

          <span aria-hidden="true" className={styles.bracketTl} />
          <span aria-hidden="true" className={styles.bracketTr} />
          <span aria-hidden="true" className={styles.bracketBl} />
          <span aria-hidden="true" className={styles.bracketBr} />

          <div aria-hidden="true" className={styles.crosshairTop}>
            <span className={styles.crosshair} />
            <span className={styles.crosshair} />
          </div>

          <div className={styles.hero} data-motion="hero">
            <img alt="" height={18} src={SITE_ASSETS.accentTokyoTwinStar} width={18} />

            <div className={styles.mascotStage}>
              <img
                alt=""
                className={styles.cornerTl}
                height={14}
                src={SITE_ASSETS.accentCornerTl}
                width={14}
              />
              <img
                alt=""
                className={styles.cornerTr}
                height={14}
                src={SITE_ASSETS.accentCornerTr}
                width={14}
              />
              <img
                alt=""
                className={styles.cornerBl}
                height={14}
                src={SITE_ASSETS.accentCornerBl}
                width={14}
              />
              <img
                alt=""
                className={styles.cornerBr}
                height={14}
                src={SITE_ASSETS.accentCornerBr}
                width={14}
              />
              <MascotClipStage
                className={styles.mascotImage}
                height={272}
                media={MASCOT_CLIPS.dance}
                width={210}
              />
            </div>

            <div className={styles.copyBlock}>
              <h1
                className={styles.heading}
                id="contact-confirmed-heading"
                ref={headingRef}
                tabIndex={-1}
              >
                <span>Message </span>
                <span className={styles.serifAccent}>received.</span>
              </h1>
              <p className={styles.summary}>
                {`Thank you, ${submission.firstName} — I’ll reply to ${submission.email} within 24 hours.`}
              </p>
            </div>

            <div className={styles.actions}>
              <Link className={styles.primaryAction} to={ROUTES.home}>
                ← BACK TO HOME
              </Link>
              <button className={styles.secondaryAction} onClick={onReset} type="button">
                SEND ANOTHER
              </button>
            </div>
          </div>

          <div aria-hidden="true" className={styles.crosshairBottom}>
            <span className={styles.crosshair} />
            <span className={styles.crosshair} />
          </div>
        </div>
      </div>

      <div className={styles.statusBar}>
        <div className={styles.statusInner}>
          <p className={styles.statusMuted}>
            {easternTime ? `DISPATCHED  //  ${easternTime}` : 'DISPATCHED'}
          </p>
          <p className={styles.statusActive}>
            <span>STATUS</span>
            <span aria-hidden="true" className={styles.signalDot} />
            <span>
              {deliveryMode === 'delivered' ? 'DELIVERED TO INBOX' : 'LOCAL PREVIEW MODE'}
            </span>
          </p>
          <p className={styles.statusMuted}>{`${SITE_META.title.toUpperCase()}  /  CONTACT`}</p>
        </div>
      </div>
    </section>
  );
}
