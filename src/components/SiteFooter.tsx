import { Link } from '@tanstack/react-router';
import { ROUTES, SITE_CONTACT, SITE_META, SOCIAL_LINKS } from '../config/site';
import { formatWorkCountLabel, getRouteFooterLabel } from '../lib/navigation';
import { useEasternTime } from '../lib/useEasternTime';
import { useReducedMotion } from '../motion/useReducedMotion';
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
  readonly isEmailCopied: boolean;
  readonly onOpenMenu: () => void;
  readonly onCopyEmail: () => void;
}

/**
 * Dark portfolio footer matching Figma 07 — Footer with directory columns, Tokyo Checker
 * decorative corner, colophon, J—A monogram, and live route status.
 */
export function SiteFooter({
  pathname,
  projectCount,
  isEmailCopied,
  onOpenMenu,
  onCopyEmail,
}: SiteFooterProps) {
  const easternTime = useEasternTime();
  const prefersReducedMotion = useReducedMotion();
  const routeLabel = getRouteFooterLabel(pathname);

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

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
            <button className={styles.itemButton} onClick={onOpenMenu} type="button">
              A—4 Menu [ M ]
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
            <button className={styles.itemButton} onClick={onCopyEmail} type="button">
              {isEmailCopied ? 'Email copied ✓' : 'Copy email [ C ]'}
            </button>
            <button className={styles.itemButton} onClick={handleBackToTop} type="button">
              Back to top ↑
            </button>
            <span aria-live="polite" className={styles.srOnly}>
              {isEmailCopied ? `Copied ${SITE_CONTACT.email} to clipboard.` : ''}
            </span>
          </section>
        </div>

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
}
