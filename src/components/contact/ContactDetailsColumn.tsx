import { MASCOT_CLIPS } from '../../config/mascotClips';
import { SITE_ASSETS, SITE_CONTACT, SOCIAL_LINKS } from '../../config/site';
import { formatChannelDisplayUrl } from '../../lib/contactForm';
import { CopyEmailButton } from '../CopyEmailButton';
import { MascotClipStage } from '../motion/MascotClipStage';
import styles from './ContactDetailsColumn.module.css';

/**
 * Left Contact column matching Figma 02.1 Contact Intro & Details and 02.2 Mascot Accent Stage,
 * with copyable direct email, channel rows, and bracketed Peace Sign mascot.
 */
export function ContactDetailsColumn() {
  return (
    <div className={styles.column}>
      <header className={styles.intro} data-motion="hero">
        <h1 className={styles.heading} id="contact-heading">
          <span className={styles.headingLine}>Start a</span>
          <span className={styles.headingLine}>conversation.</span>
        </h1>
        <p className={styles.summary}>
          Have a role in mind, a technical question, or something interesting you’re building? I’d
          love to hear about it.
        </p>
      </header>

      <ul aria-label="Direct contact channels" className={styles.channelList}>
        <li className={styles.channelRow}>
          <div className={styles.channelInfo}>
            <span className={styles.channelLabel}>EMAIL</span>
            <a className={styles.channelValue} href={`mailto:${SITE_CONTACT.email}`}>
              {SITE_CONTACT.email}
            </a>
          </div>
          <CopyEmailButton className={styles.copyButton} label="[ COPY ]" />
        </li>

        {SOCIAL_LINKS.map((link) => (
          <li className={styles.channelRow} key={link.href}>
            <div className={styles.channelInfo}>
              <span className={styles.channelLabel}>{link.label.toUpperCase()}</span>
              <a
                className={styles.channelValue}
                href={link.href}
                rel="noopener noreferrer"
                target="_blank"
              >
                {formatChannelDisplayUrl(link.href)}
              </a>
            </div>
            <span aria-hidden="true" className={styles.channelArrow}>
              ↗
            </span>
          </li>
        ))}
      </ul>

      <figure className={styles.mascotFigure}>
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
            media={MASCOT_CLIPS.checkingPhone}
            width={210}
          />
        </div>

        <figcaption className={styles.mascotCaption}>
          <img alt="" height={13} src={SITE_ASSETS.accentTerminal} width={13} />
          <span>FIG. 07 // DIRECT TO INBOX</span>
        </figcaption>
      </figure>
    </div>
  );
}
