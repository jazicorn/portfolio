import { useRouterState } from '@tanstack/react-router';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { SITE_CONTACT } from '../config/site';
import { listProjects } from '../content/projects';
import { isShortcutEventEligible } from '../lib/navigation';
import { NavigationOverlay } from './NavigationOverlay';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';
import styles from './SiteShell.module.css';

const MAIN_CONTENT_ID = 'main-content';
const OVERLAY_DIALOG_ID = 'site-navigation-overlay';
const COPY_FEEDBACK_DURATION_MS = 2500;

export interface SiteShellProps {
  readonly children: ReactNode;
}

/**
 * Shared semantic document layout composing the skip link, Figma top navigation,
 * main content landmark, dark footer, and full-screen navigation overlay.
 */
export function SiteShell({ children }: SiteShellProps) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const projectCount = listProjects().length;

  const openMenu = useCallback(() => setIsMenuOpen(true), []);
  const closeMenu = useCallback(() => setIsMenuOpen(false), []);
  const toggleMenu = useCallback(() => setIsMenuOpen((prev) => !prev), []);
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
      />

      <main className={styles.main} id={MAIN_CONTENT_ID} tabIndex={-1}>
        {children}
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
    </div>
  );
}

function useCopyEmail(email: string) {
  const [isCopied, setIsCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  const copyEmail = useCallback(() => {
    if (typeof navigator === 'undefined' || !navigator.clipboard) {
      return;
    }

    void navigator.clipboard
      .writeText(email)
      .then(() => {
        setIsCopied(true);
        if (timerRef.current !== null) {
          window.clearTimeout(timerRef.current);
        }
        timerRef.current = window.setTimeout(() => setIsCopied(false), COPY_FEEDBACK_DURATION_MS);
      })
      .catch((error: unknown) => {
        console.error('Failed to copy contact email to clipboard.', error);
      });
  }, [email]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  return { isCopied, copyEmail };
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
      const target = event.target instanceof HTMLElement ? event.target : null;
      const isEligible = isShortcutEventEligible({
        targetTagName: target?.tagName ?? null,
        isContentEditable: target?.isContentEditable ?? false,
        altKey: event.altKey,
        ctrlKey: event.ctrlKey,
        metaKey: event.metaKey,
      });

      if (!isEligible) {
        return;
      }

      const key = event.key.toLowerCase();

      if (key === 'm') {
        event.preventDefault();
        onToggleMenu();
      } else if (key === 'c' && !isMenuOpen) {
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
