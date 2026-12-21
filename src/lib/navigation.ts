import { ROUTES, SITE_META } from '../config/site';

const EASTERN_TIME_ZONE = 'America/New_York';
const EDITABLE_TAG_NAMES = new Set(['INPUT', 'TEXTAREA', 'SELECT']);

export const MENU_KEY = 'M';
export const COPY_EMAIL_KEY = 'C';

/** Only the menu shortcut remains available while the navigation overlay is open. */
export function getChromeShortcut(key: string, enabled: boolean, menuOpen: boolean) {
  if (!enabled) return null;
  const normalized = key.toUpperCase();
  if (normalized === MENU_KEY) return 'menu';
  if (normalized === COPY_EMAIL_KEY && !menuOpen) return 'copy';
  return null;
}

export interface ShortcutEligibilityInput {
  readonly targetTagName: string | null;
  readonly isContentEditable: boolean;
  readonly altKey: boolean;
  readonly ctrlKey: boolean;
  readonly metaKey: boolean;
  readonly isComposing?: boolean;
  readonly repeat?: boolean;
  readonly defaultPrevented?: boolean;
  readonly hasBlockingModalOpen?: boolean;
}

/**
 * Resolves the uppercase footer route label for the current application pathname.
 */
export function getRouteFooterLabel(pathname: string): string {
  const normalized = normalizePathname(pathname);
  const prefix = SITE_META.title.toUpperCase();

  if (normalized === ROUTES.home) {
    return `${prefix} — HOME`;
  }

  if (normalized === ROUTES.work) {
    return `${prefix} — WORK`;
  }

  if (normalized.startsWith(`${ROUTES.work}/`)) {
    return `${prefix} — CASE STUDY`;
  }

  if (normalized === ROUTES.about) {
    return `${prefix} — INFO`;
  }

  if (normalized === ROUTES.contact) {
    return `${prefix} — CONTACT`;
  }

  return `${prefix} — 404`;
}

/**
 * Determines whether a single-key global shortcut (`M`, `C`) is safe to trigger without
 * interfering with text entry or system modifier shortcuts.
 */
export function isShortcutEventEligible(input: ShortcutEligibilityInput): boolean {
  if (input.hasBlockingModalOpen || input.isComposing || input.repeat || input.defaultPrevented) {
    return false;
  }

  if (input.altKey || input.ctrlKey || input.metaKey) {
    return false;
  }

  if (input.isContentEditable) {
    return false;
  }

  if (input.targetTagName && EDITABLE_TAG_NAMES.has(input.targetTagName.toUpperCase())) {
    return false;
  }

  return true;
}

/** Apply the same typing and browser-shortcut exclusions to menu and slider keys. */
export function canHandleShortcut(event: KeyboardEvent, hasBlockingModalOpen = false): boolean {
  const target = event.target instanceof HTMLElement ? event.target : null;
  return isShortcutEventEligible({
    targetTagName: target?.tagName ?? null,
    isContentEditable: target?.isContentEditable ?? false,
    altKey: event.altKey,
    ctrlKey: event.ctrlKey,
    metaKey: event.metaKey,
    repeat: event.repeat,
    isComposing: event.isComposing,
    defaultPrevented: event.defaultPrevented,
    hasBlockingModalOpen,
  });
}

/**
 * Formats a Date into an Eastern Time 24-hour clock string (e.g. `EST 07:35` or `EDT 14:20`).
 */
export function formatEasternTime(date: Date): string {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: EASTERN_TIME_ZONE,
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
    timeZoneName: 'short',
  }).formatToParts(date);

  const hour = parts.find((part) => part.type === 'hour')?.value ?? '00';
  const minute = parts.find((part) => part.type === 'minute')?.value ?? '00';
  const zone = parts.find((part) => part.type === 'timeZoneName')?.value ?? 'ET';

  return `${zone} ${hour}:${minute}`;
}

/**
 * Formats a project count as a zero-padded two-digit label (e.g. `04`) when non-zero.
 */
export function formatWorkCountLabel(count: number): string {
  if (count <= 0) {
    return 'Work';
  }

  return `Work (${String(count).padStart(2, '0')})`;
}

function normalizePathname(pathname: string): string {
  const trimmed = pathname.trim();

  if (!trimmed || trimmed === '/') {
    return '/';
  }

  const withLeadingSlash = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return withLeadingSlash.endsWith('/') ? withLeadingSlash.slice(0, -1) : withLeadingSlash;
}
