import { Link } from '@tanstack/react-router';
import { memo } from 'react';
import { ROUTES, SITE_CONTACT, SITE_META, SOCIAL_LINKS } from '../config/site';
import {
  COPY_EMAIL_KEY,
  MENU_KEY,
  formatWorkCountLabel,
  getRouteFooterLabel,
} from '../lib/navigation';
import { reducedMotion, shortcutsDisabled } from '../lib/sitePreferences';
import type { CopyEmailController } from '../lib/useCopyEmail';
import { useEasternTime } from '../lib/useEasternTime';
import { useShortcutPreference } from '../lib/useShortcutPreference';
import { useMotionPreference } from '../motion/useReducedMotion';
import styles from './SiteFooter.module.css';

const CHECKER_CELL_INDICES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14] as const;
const BARCODE_WIDTH_CLASSES = [
  'barWide',
  'barThin',
  'barHeavy',
  'barThin',
  'barThin',
  'barWide',
  'barThin',
  'barHeavy',
  'barWide',
  'barThin',
  'barWide',
] as const;

const COLOPHON_EMBLEM = `   +  ·  ·  +\n  / \\   / \\\n /___\\ /___\\\n  J  A  Z  I`;

export interface SiteFooterProps {
  readonly pathname: string;
  readonly projectCount: number;
  readonly clipboard: CopyEmailController;
  readonly onOpenMenu: () => void;
  readonly onBackToTop: () => void;
}

/**
 * Dark portfolio footer matching Figma 07 — Footer with directory columns, Tokyo Checker
 * decorative corner, colophon, J—A monogram, and live route status.
 */
export const SiteFooter = memo(function SiteFooter({
  pathname,
  projectCount,
  clipboard,
  onOpenMenu,
  onBackToTop,
}: SiteFooterProps) {
  const easternTime = useEasternTime();
  const shortcuts = useShortcutPreference();
  const routeLabel = getRouteFooterLabel(pathname);
  let copyLabel = shortcuts ? `Copy email [ ${COPY_EMAIL_KEY} ]` : 'Copy email';
  if (clipboard.isCopied) copyLabel = 'Email copied ✓';
  if (clipboard.hasFailed) copyLabel = 'Copy failed';

  return (
    <footer className={styles.footer}>
      <div aria-hidden="true" className={styles.checkerMask}>
        {CHECKER_CELL_INDICES.map((cell) => (
          <span className={styles.checkerCell} data-cell={cell} key={cell} />
        ))}
      </div>

      <div className={styles.inner}>
        <div className={styles.directory}>
          <section aria-labelledby="footer-coords" className={styles.column}>
            <h2 className={styles.columnHeading} id="footer-coords">
              COORDINATES
            </h2>
            <p className={styles.itemText}>{SITE_CONTACT.location}</p>
            {easternTime ? <p className={styles.itemText}>{easternTime}</p> : null}
            <p className={styles.itemText}>{SITE_CONTACT.availability}</p>
          </section>

          <nav aria-labelledby="footer-index" className={styles.column}>
            <h2 className={styles.columnHeading} id="footer-index">
              INDEX
            </h2>
            <Link className={styles.itemLink} to={ROUTES.work}>
              {`A—1 ${formatWorkCountLabel(projectCount)}`}
            </Link>
            <Link className={styles.itemLink} to={ROUTES.about}>
              A—2 Info
            </Link>
            <Link className={styles.itemLink} to={ROUTES.contact}>
              A—3 Contact
            </Link>
            <button
              aria-haspopup="dialog"
              aria-keyshortcuts={shortcuts ? MENU_KEY : undefined}
              className={styles.itemButton}
              onClick={onOpenMenu}
              type="button"
            >
              {shortcuts ? `A—4 Menu [ ${MENU_KEY} ]` : 'A—4 Menu'}
            </button>
          </nav>

          {SOCIAL_LINKS.length > 0 ? (
            <nav aria-labelledby="footer-channels" className={styles.column}>
              <h2 className={styles.columnHeading} id="footer-channels">
                CHANNELS
              </h2>
              {SOCIAL_LINKS.map((link) => (
                <a
                  className={styles.itemLink}
                  href={link.href}
                  key={link.href}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {`${link.label} ↗`}
                </a>
              ))}
            </nav>
          ) : null}

          <section aria-labelledby="footer-direct" className={styles.column}>
            <h2 className={styles.columnHeading} id="footer-direct">
              DIRECT
            </h2>
            <a className={styles.itemLink} href={`mailto:${SITE_CONTACT.email}`}>
              {`${SITE_CONTACT.email} ↗`}
            </a>
            <button
              aria-keyshortcuts={shortcuts ? COPY_EMAIL_KEY : undefined}
              className={styles.itemButton}
              onClick={clipboard.copyEmail}
              type="button"
            >
              {copyLabel}
            </button>
            <button className={styles.itemButton} onClick={onBackToTop} type="button">
              Back to top ↑
            </button>
            <span className={clipboard.hasFailed ? styles.copyError : 'srOnly'} role="status">
              {clipboard.message}
            </span>
          </section>
        </div>

        <FooterPreferences shortcuts={shortcuts} />

        <div className={styles.colophon}>
          <pre aria-hidden="true" className={styles.asciiEmblem}>
            {COLOPHON_EMBLEM}
          </pre>
          <div className={styles.colophonMeta}>
            <p>:: J A Z I C O R N // D E V E L O P E R T O O L S &amp; S Y S T E M S ::</p>
            <p>DM SANS + INSTRUMENT SERIF ITALIC + IBM PLEX MONO · SHARP 0PX MONOCHROME</p>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <p>{`© ${SITE_META.copyrightYear} ${SITE_META.author.toUpperCase()}`}</p>

          <div aria-hidden="true" className={styles.monogramLockup}>
            <span className={styles.monogramBox}>{SITE_META.monogram}</span>
            <span className={styles.monogramDash} />
            <span className={styles.barcode}>
              {BARCODE_WIDTH_CLASSES.map((widthClass, index) => (
                <span className={styles[widthClass]} key={`${widthClass}-${index}`} />
              ))}
            </span>
          </div>

          <p>{routeLabel}</p>
        </div>
      </div>
    </footer>
  );
});

function FooterPreferences({ shortcuts }: { readonly shortcuts: boolean }) {
  const { system, reduced } = useMotionPreference();
  const motionState = reduced ? 'ON' : 'OFF';
  return (
    <div aria-label="Accessibility preferences" className={styles.preferences} role="group">
      <button
        aria-pressed={shortcuts}
        className={styles.itemButton}
        onClick={shortcutsDisabled.toggle}
        type="button"
      >
        Single-key shortcuts
        <span aria-hidden="true">{shortcuts ? '[ ON ]' : '[ OFF ]'}</span>
      </button>
      <button
        aria-disabled={system}
        aria-pressed={reduced}
        className={styles.itemButton}
        onClick={system ? undefined : reducedMotion.toggle}
        type="button"
      >
        Reduce motion
        <span aria-hidden={!system}>{system ? '[ ON · SYSTEM ]' : `[ ${motionState} ]`}</span>
      </button>
    </div>
  );
}
