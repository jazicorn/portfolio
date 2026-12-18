import { Link } from '@tanstack/react-router';
import { useEffect, useRef, useState, type RefObject } from 'react';
import {
  OVERLAY_NAV_ITEMS,
  SITE_ASSETS,
  SITE_CONTACT,
  SITE_META,
  SOCIAL_LINKS,
  type OverlayNavItem,
} from '../config/site';
import { formatWorkCountLabel } from '../lib/navigation';
import { useEasternTime } from '../lib/useEasternTime';
import styles from './NavigationOverlay.module.css';

const FOCUSABLE_SELECTOR = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export interface NavigationOverlayProps {
  readonly id: string;
  readonly isOpen: boolean;
  readonly projectCount: number;
  readonly returnFocusRef: RefObject<HTMLElement | null>;
  readonly onClose: () => void;
}

/**
 * Full-viewport dark navigation dialog matching Figma 05 — Overlay / Navigation Menu,
 * with Escape dismissal, Tab focus trapping, and focus restoration.
 */
export function NavigationOverlay({
  id,
  isOpen,
  projectCount,
  returnFocusRef,
  onClose,
}: NavigationOverlayProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const easternTime = useEasternTime();

  useOverlayDialogEffects({ isOpen, dialogRef, closeButtonRef, returnFocusRef, onClose });

  if (!isOpen) {
    return null;
  }

  const activeItem: OverlayNavItem | undefined =
    OVERLAY_NAV_ITEMS[activeIndex] ?? OVERLAY_NAV_ITEMS[0];
  const previewMeta =
    activeItem?.to === '/work' && projectCount > 0
      ? `${activeItem.previewCaption} · ${formatWorkCountLabel(projectCount).toUpperCase()}`
      : (activeItem?.previewCaption ?? SITE_META.title.toUpperCase());

  return (
    <div
      aria-label="Site navigation"
      aria-modal="true"
      className={styles.overlay}
      id={id}
      ref={dialogRef}
      role="dialog"
    >
      <div className={styles.topBar}>
        <p className={styles.topLabel}>{`${SITE_META.wordmark}   /   NAVIGATION OVERLAY`}</p>
        {easternTime ? <p className={styles.telemetry}>{easternTime}</p> : null}
        <button className={styles.closeButton} onClick={onClose} ref={closeButtonRef} type="button">
          [close ×]
        </button>
      </div>

      <div className={styles.body}>
        <nav aria-label="Full-screen navigation" className={styles.primaryNav}>
          <ul className={styles.navList}>
            {OVERLAY_NAV_ITEMS.map((item, index) => {
              const isSelected = index === activeIndex;

              return (
                <li key={item.to}>
                  <Link
                    className={isSelected ? styles.navItemActive : styles.navItem}
                    onClick={onClose}
                    onFocus={() => setActiveIndex(index)}
                    onMouseEnter={() => setActiveIndex(index)}
                    to={item.to}
                  >
                    <span className={styles.indexLabel}>{item.indexLabel}</span>
                    <span className={styles.displayLabel}>
                      <span className={styles.leadText}>{item.leadText}</span>
                      <span className={styles.accentWord}>{item.accentWord}</span>
                    </span>
                    <span aria-hidden="true" className={styles.arrow}>
                      ↗
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {activeItem ? (
          <aside aria-label="Destination preview" className={styles.previewCard}>
            <div className={styles.previewHeader}>
              <span>ACTIVE PREVIEW</span>
              <span>{activeItem.figureLabel}</span>
            </div>
            <img
              alt=""
              className={styles.previewImage}
              decoding="async"
              height={326}
              src={SITE_ASSETS.overlayPreview}
              width={308}
            />
            <div className={styles.previewFooter}>
              <span className={styles.previewCaption}>{previewMeta}</span>
              <span className={styles.previewYear}>{SITE_META.copyrightYear}</span>
            </div>
          </aside>
        ) : null}
      </div>

      <div className={styles.bottomBar}>
        <div className={styles.channelList}>
          {SOCIAL_LINKS.map((link) => (
            <a
              className={styles.bottomLink}
              href={link.href}
              key={link.href}
              rel="noopener noreferrer"
              target="_blank"
            >
              {`${link.label.toUpperCase()} ↗`}
            </a>
          ))}
          <a className={styles.bottomLink} href={`mailto:${SITE_CONTACT.email}`}>
            {`${SITE_CONTACT.email.toUpperCase()} ↗`}
          </a>
        </div>
        <p className={styles.hints}>[ ESC ] TO CLOSE · [ TAB ] TO NAVIGATE</p>
      </div>
    </div>
  );
}

interface OverlayDialogEffectsOptions {
  readonly isOpen: boolean;
  readonly dialogRef: RefObject<HTMLDivElement | null>;
  readonly closeButtonRef: RefObject<HTMLButtonElement | null>;
  readonly returnFocusRef: RefObject<HTMLElement | null>;
  readonly onClose: () => void;
}

function useOverlayDialogEffects({
  isOpen,
  dialogRef,
  closeButtonRef,
  returnFocusRef,
  onClose,
}: OverlayDialogEffectsOptions): void {
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        trapDialogFocus(event, dialogRef.current);
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      returnFocusRef.current?.focus();
    };
  }, [isOpen, dialogRef, closeButtonRef, returnFocusRef, onClose]);
}

function trapDialogFocus(event: KeyboardEvent, container: HTMLElement): void {
  const focusables = Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));

  if (focusables.length === 0) {
    return;
  }

  const first = focusables[0];
  const last = focusables[focusables.length - 1];

  if (!first || !last) {
    return;
  }

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}
