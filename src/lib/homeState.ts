const COORDINATE_MIN = 0;
const COORDINATE_MAX = 9999;
const COORDINATE_PAD_LENGTH = 4;

/**
 * Toggles an archive accordion row, collapsing it when already expanded.
 */
export function toggleExpandedSlug(currentSlug: string | null, targetSlug: string): string | null {
  return currentSlug === targetSlug ? null : targetSlug;
}

/**
 * Formats a zero-based project index into the editorial sequence label (`A — 1`, `A — 2`, ...).
 */
export function formatProjectIndex(index: number): string {
  const safePosition = Number.isFinite(index) && index >= 0 ? Math.floor(index) + 1 : 1;
  return `A — ${safePosition}`;
}

/**
 * Normalizes a numeric viewport pointer coordinate into a four-digit telemetry string (`0842`).
 */
export function formatCoordinateValue(value: number): string {
  if (!Number.isFinite(value)) {
    return '0000';
  }

  const clamped = Math.min(COORDINATE_MAX, Math.max(COORDINATE_MIN, Math.round(value)));
  return String(clamped).padStart(COORDINATE_PAD_LENGTH, '0');
}
