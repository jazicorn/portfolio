import { useRouterState } from '@tanstack/react-router';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { SITE_CONTACT } from '../config/site';
import { listProjects } from '../content/projects';
import { canHandleShortcut } from '../lib/navigation';
import { PRELOADER_ACTIVE_ATTRIBUTE } from '../lib/preloaderState';
import { useCopyEmail } from '../lib/useCopyEmail';
import { RouteMotionScope } from '../motion/useRouteMotion';
import { NavigationOverlay } from './NavigationOverlay';
import { SiteFooter } from './SiteFooter';
import { SiteHeader, type SiteHeaderTone } from './SiteHeader';
import { SitePreloader } from './SitePreloader';
import styles from './SiteShell.module.css';

const MAIN_CONTENT_ID = 'main-content';
const OVERLAY_DIALOG_ID = 'site-navigation-overlay';
const MODAL_DIALOG_SELECTOR = '[role="dialog"][aria-modal="true"]';

export interface SiteShellProps {
  readonly children: ReactNode;
  readonly headerTone?: SiteHeaderTone;
}

/**
 * Shared semantic document layout composing the skip link, Figma top navigation,
 * main content landmark, dark footer, and full-screen navigation overlay.
 */
export function SiteShell({ children, headerTone = 'light' }: SiteShellProps) {
  const { pathname, hash } = useRouterState({
    select: (state) => state.resolvedLocation ?? state.location,
  });
  const previousPath = useRef(pathname);
  const [menuOpenedOnPath, setMenuOpenedOnPath] = useState<string | null>(null);
  const isMenuOpen = menuOpenedOnPath === pathname;
  const mainRef = useRef<HTMLElement | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const projectCount = listProjects().length;

  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    setMenuOpenedOnPath(null);
    const destination = hash ? document.getElementById(hash) : null;
    (destination ?? mainRef.current)?.focus({ preventScroll: true });
  }, [pathname, hash]);

  const openMenu = useCallback(() => setMenuOpenedOnPath(pathname), [pathname]);
  const closeMenu = useCallback(() => setMenuOpenedOnPath(null), []);
  const toggleMenu = useCallback(
    () => setMenuOpenedOnPath((prev) => (prev === pathname ? null : pathname)),
    [pathname],
  );
  const { isCopied, copyEmail } = useCopyEmail(SITE_CONTACT.email);

  useGlobalChromeShortcuts({ isMenuOpen, onToggleMenu: toggleMenu, onCopyEmail: copyEmail });

  return (
    <div className={styles.shell}>
      <a className={styles.skipLink} href={`#${MAIN_CONTENT_ID}`}>
        Skip to content
      </a>

      <SiteHeader
        isMenuOpen={isMenuOpen}
        menuButtonRef={menuButtonRef}
        onOpenMenu={openMenu}
        overlayId={OVERLAY_DIALOG_ID}
        tone={headerTone}
      />

      <main className={styles.main} id={MAIN_CONTENT_ID} ref={mainRef} tabIndex={-1}>
        <RouteMotionScope value={mainRef}>{children}</RouteMotionScope>
      </main>

      <SiteFooter
        isEmailCopied={isCopied}
        onCopyEmail={copyEmail}
        onOpenMenu={openMenu}
        pathname={pathname}
        projectCount={projectCount}
      />

      <NavigationOverlay
        id={OVERLAY_DIALOG_ID}
        isOpen={isMenuOpen}
        onClose={closeMenu}
        projectCount={projectCount}
        returnFocusRef={menuButtonRef}
      />

      <SitePreloader />
    </div>
  );
}

interface GlobalShortcutsOptions {
  readonly isMenuOpen: boolean;
  readonly onToggleMenu: () => void;
  readonly onCopyEmail: () => void;
}

function useGlobalChromeShortcuts({
  isMenuOpen,
  onToggleMenu,
  onCopyEmail,
}: GlobalShortcutsOptions): void {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();
      if (key !== 'm' && key !== 'c') return;
      if (document.documentElement.hasAttribute(PRELOADER_ACTIVE_ATTRIBUTE)) return;
      if (!canHandleShortcut(event, hasExternalModalOpen())) return;

      if (key === 'm') {
        event.preventDefault();
        onToggleMenu();
      } else if (!isMenuOpen) {
        event.preventDefault();
        onCopyEmail();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMenuOpen, onToggleMenu, onCopyEmail]);
}

function hasExternalModalOpen(): boolean {
  const openDialogs = document.querySelectorAll<HTMLElement>(MODAL_DIALOG_SELECTOR);
  return Array.from(openDialogs).some((dialog) => dialog.id !== OVERLAY_DIALOG_ID);
}
