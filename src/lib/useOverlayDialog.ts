import { useEffect, type RefObject } from 'react';

const FOCUSABLE_SELECTOR = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export interface UseOverlayDialogOptions {
  readonly isOpen: boolean;
  readonly dialogRef: RefObject<HTMLElement | null>;
  readonly initialFocusRef: RefObject<HTMLElement | null>;
  readonly returnFocusRef: RefObject<HTMLElement | null>;
  readonly onClose: () => void;
}

/**
 * Manages modal dialog body scroll locking, Escape dismissal, Tab focus trapping,
 * initial focus placement, and focus restoration upon close.
 */
export function useOverlayDialog({
  isOpen,
  dialogRef,
  initialFocusRef,
  returnFocusRef,
  onClose,
}: UseOverlayDialogOptions): void {
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!isOpen || !dialog) {
      return;
    }

    const trigger = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    const restoreBackground = isolateDialog(dialog);
    document.body.style.overflow = 'hidden';
    initialFocusRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.isComposing) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab') {
        trapDialogFocus(event, dialog);
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      restoreBackground();
      if (trigger instanceof HTMLElement && trigger !== document.body && trigger.isConnected) {
        trigger.focus({ preventScroll: true });
      } else {
        // Switching Work layouts can remove the original button below the fold.
        returnFocusRef.current?.focus();
      }
    };
  }, [isOpen, dialogRef, initialFocusRef, returnFocusRef, onClose]);
}

/** The slider lives inside main, whereas the menu is a sibling of main. */
function isolateDialog(dialog: HTMLElement): () => void {
  const background: HTMLElement[] = [];
  let branch = dialog;
  while (branch.parentElement && branch.parentElement !== document.body) {
    for (const sibling of branch.parentElement.children) {
      if (sibling === branch || !(sibling instanceof HTMLElement) || sibling.inert) continue;
      sibling.inert = true;
      background.push(sibling);
    }
    branch = branch.parentElement;
  }
  return () => {
    for (const element of background) element.inert = false;
  };
}

function trapDialogFocus(event: KeyboardEvent, container: HTMLElement): void {
  const focusables = Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    (item) => item.tabIndex >= 0 && !item.closest('[inert]') && item.getClientRects().length > 0,
  );

  const first = focusables[0];
  const last = focusables[focusables.length - 1];

  if (!first || !last) {
    event.preventDefault();
    return;
  }

  if (!container.contains(document.activeElement)) {
    event.preventDefault();
    (event.shiftKey ? last : first).focus();
  } else if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}
