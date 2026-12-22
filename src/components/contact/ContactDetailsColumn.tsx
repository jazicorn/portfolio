import { MASCOT_CLIPS } from '../../config/mascotClips';
import { SITE_ASSETS, SITE_CONTACT, SOCIAL_LINKS } from '../../config/site';
import { formatChannelDisplayUrl } from '../../lib/contactForm';
import { CopyEmailButton } from '../CopyEmailButton';
import { MascotClipStage } from '../motion/MascotClipStage';
import styles from './ContactDetailsColumn.module.css';

const CORNER_SIZE = 14;
const MASCOT_CORNERS = [
  { className: styles.cornerTl, src: SITE_ASSETS.accentCornerTl },
  { className: styles.cornerTr, src: SITE_ASSETS.accentCornerTr },
  { className: styles.cornerBl, src: SITE_ASSETS.accentCornerBl },
  { className: styles.cornerBr, src: SITE_ASSETS.accentCornerBr },
];

/** Promote the direct email channel into the form's space when inquiries are paused. */
export function ContactDetailsColumn() {
  return (
    <div className={styles.column} data-email-only={!SITE_CONTACT.formEnabled}>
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
        <EmailChannel />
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

      <ContactMascot />
    </div>
  );
}

function EmailChannel() {
  const emailOnly = !SITE_CONTACT.formEnabled;
  return (
    <li className={emailOnly ? styles.directEmail : styles.channelRow}>
      <div className={styles.channelInfo}>
        <span className={styles.channelLabel}>{emailOnly ? 'Contact me at' : 'EMAIL'}</span>
        <a className={styles.channelValue} href={`mailto:${SITE_CONTACT.email}`}>
          {SITE_CONTACT.email}
          {emailOnly ? <span aria-hidden="true"> ↗</span> : null}
        </a>
      </div>
      <CopyEmailButton
        className={emailOnly ? styles.directCopy : styles.copyButton}
        label={emailOnly ? undefined : '[ COPY ]'}
      />
    </li>
  );
}

function ContactMascot() {
  return (
    <figure className={styles.mascotFigure}>
      <div className={styles.mascotStage}>
        {MASCOT_CORNERS.map(({ className, src }) => (
          <img
            alt=""
            className={className}
            height={CORNER_SIZE}
            key={src}
            src={src}
            width={CORNER_SIZE}
          />
        ))}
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
  );
}
