import { Link } from '@tanstack/react-router';
import type { ReactNode } from 'react';
import { NAV_ITEMS, ROUTES, SITE_META } from '../config/site';
import styles from './SiteShell.module.css';

const MAIN_CONTENT_ID = 'main-content';

export interface SiteShellProps {
  readonly children: ReactNode;
}

/**
 * Shared semantic document layout providing skip navigation, header nav, main landmark, and footer.
 */
export function SiteShell({ children }: SiteShellProps) {
  return (
    <div className={styles.shell}>
      <a className={styles.skipLink} href={`#${MAIN_CONTENT_ID}`}>
        Skip to content
      </a>

      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link className={styles.brand} to={ROUTES.home}>
            {SITE_META.title}
          </Link>

          <nav aria-label="Primary">
            <ul className={styles.navList}>
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <Link
                    className={styles.navLink}
                    to={item.to}
                    activeProps={{ 'aria-current': 'page', className: styles.navLinkActive }}
                    activeOptions={{ exact: item.to === ROUTES.home }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main className={styles.main} id={MAIN_CONTENT_ID} tabIndex={-1}>
        {children}
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <p className={styles.footerText}>{SITE_META.title}</p>
        </div>
      </footer>
    </div>
  );
}
