import { SITE_CONTACT } from '../../config/site';
import { useEasternTime } from '../../lib/useEasternTime';
import styles from './ContactStatusRail.module.css';

/**
 * Full-bleed Lilac Mist status rail matching Figma 01.2 — Status Rail,
 * displaying live Eastern Time, availability status, and response window.
 */
export function ContactStatusRail() {
  const easternTime = useEasternTime();
  const timeLabel = easternTime ? `${easternTime}  ·  UNITED STATES` : 'UNITED STATES';

  return (
    <div className={styles.rail}>
      <div className={styles.inner}>
        <p className={styles.muted}>{timeLabel}</p>
        <p className={styles.availability}>
          <span aria-hidden="true" className={styles.signalDot} />
          <span>{SITE_CONTACT.availability.toUpperCase()}</span>
        </p>
        <p className={styles.muted}>TYPICAL RESPONSE &lt; 24H</p>
      </div>
    </div>
  );
}
