import { Link } from '@tanstack/react-router';
import type { RefObject } from 'react';
import { NAV_ITEMS, ROUTES, SITE_ASSETS, SITE_META } from '../config/site';
import styles from './SiteHeader.module.css';

export type SiteHeaderTone = 'light' | 'dark';

export interface SiteHeaderProps {
  readonly isMenuOpen: boolean;
  readonly overlayId: string;
  readonly menuButtonRef: RefObject<HTMLButtonElement | null>;
  readonly onOpenMenu: () => void;
  readonly tone?: SiteHeaderTone;
}

/**
 * Figma-aligned top navigation bar featuring the J—A. brand lockup, primary route links,
 * and the [menu] overlay trigger.
 */
export function SiteHeader({
  isMenuOpen,
  overlayId,
  menuButtonRef,
  onOpenMenu,
  tone = 'light',
}: SiteHeaderProps) {
  return (
    <header className={styles.header} data-tone={tone}>
      <div className={styles.inner}>
        <Link aria-label={`${SITE_META.title} home`} className={styles.brand} to={ROUTES.home}>
          <img
            alt=""
            className={styles.brandMark}
            decoding="async"
            height={24}
            src={SITE_ASSETS.brandMark}
            width={24}
          />
          <span className={styles.wordmark}>{SITE_META.wordmark}</span>
        </Link>

        <div className={styles.navGroup}>
          <nav aria-label="Primary" className={styles.nav}>
            <ul className={styles.navList}>
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <Link
                    activeOptions={{ exact: item.to === ROUTES.home }}
                    activeProps={{ 'aria-current': 'page', className: styles.navLinkActive }}
                    className={styles.navLink}
                    to={item.to}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <button
            aria-controls={isMenuOpen ? overlayId : undefined}
            aria-expanded={isMenuOpen}
            aria-haspopup="dialog"
            className={styles.menuButton}
            onClick={onOpenMenu}
            ref={menuButtonRef}
            type="button"
          >
            [menu]
          </button>
        </div>
      </div>
    </header>
  );
}
