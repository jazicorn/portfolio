import type { ProjectEntry } from '../content/types';

export type WorkLayoutMode = 'grid' | 'index';

export interface AdjacentSlideIndices {
  readonly prevIndex: number | null;
  readonly nextIndex: number | null;
}

const SLIDE_NUMBER_PAD_LENGTH = 2;
export const DEFAULT_SWIPE_THRESHOLD_PX = 48;

/** Distinguish repeated project names by their position in the filtered view. */
export function formatSlideDescription(title: string, index: number, total: number): string {
  return `${title}, project ${clampSlideIndex(index, total) + 1} of ${total}`;
}

/**
 * Filters a project list by a case-insensitive tag match, returning all projects when no tag is selected.
 */
export function filterProjectsByTag(
  projects: readonly ProjectEntry[],
  activeTag: string | null,
): readonly ProjectEntry[] {
  const normalizedTarget = activeTag?.trim().toLowerCase() ?? '';

  if (!normalizedTarget) {
    return projects;
  }

  return projects.filter((project) =>
    project.tags.some((tag) => tag.trim().toLowerCase() === normalizedTarget),
  );
}

/**
 * Clamps a zero-based slide index within `[0, total - 1]`, returning `0` for empty lists.
 */
export function clampSlideIndex(index: number, total: number): number {
  if (!Number.isFinite(total) || total <= 0) {
    return 0;
  }

  const safeTotal = Math.floor(total);

  if (!Number.isFinite(index) || index <= 0) {
    return 0;
  }

  return Math.min(safeTotal - 1, Math.floor(index));
}

/**
 * Steps a zero-based slide index forward or backward with wrap-around across `[0, total - 1]`.
 */
export function stepSlideIndex(currentIndex: number, total: number, delta: number): number {
  if (!Number.isFinite(total) || total <= 0) {
    return 0;
  }

  const safeTotal = Math.floor(total);
  const safeCurrent = clampSlideIndex(currentIndex, safeTotal);
  const safeDelta = Number.isFinite(delta) ? Math.trunc(delta) : 0;

  return (((safeCurrent + safeDelta) % safeTotal) + safeTotal) % safeTotal;
}

/**
 * Resolves wrapping previous and next slide indices for side peek cards, or nulls when fewer than two items exist.
 */
export function getAdjacentSlideIndices(activeIndex: number, total: number): AdjacentSlideIndices {
  if (!Number.isFinite(total) || total <= 1) {
    return { prevIndex: null, nextIndex: null };
  }

  return {
    prevIndex: stepSlideIndex(activeIndex, total, -1),
    nextIndex: stepSlideIndex(activeIndex, total, 1),
  };
}

/**
 * Formats a zero-based index into a two-digit number string (`01`, `02`, ...).
 */
export function formatTwoDigitNumber(value: number): string {
  const safeValue = Number.isFinite(value) && value >= 0 ? Math.floor(value) : 0;
  return String(safeValue).padStart(SLIDE_NUMBER_PAD_LENGTH, '0');
}

/**
 * Formats the slider top-bar counter (`02 OF 05` or `00 OF 00` when empty).
 */
export function formatSlideCounter(activeIndex: number, total: number): string {
  if (!Number.isFinite(total) || total <= 0) {
    return '00 OF 00';
  }

  const safeTotal = Math.floor(total);
  const position = clampSlideIndex(activeIndex, safeTotal) + 1;
  return `${formatTwoDigitNumber(position)} OF ${formatTwoDigitNumber(safeTotal)}`;
}

/**
 * Formats the active slide plate fraction (`02 / 05` or `00 / 00` when empty).
 */
export function formatSlideFraction(activeIndex: number, total: number): string {
  if (!Number.isFinite(total) || total <= 0) {
    return '00 / 00';
  }

  const safeTotal = Math.floor(total);
  const position = clampSlideIndex(activeIndex, safeTotal) + 1;
  return `${formatTwoDigitNumber(position)} / ${formatTwoDigitNumber(safeTotal)}`;
}

/**
 * Converts a horizontal drag gesture into a slide step (`1` for next, `-1` for previous, `0` below threshold).
 */
export function resolveSwipeDelta(
  startX: number,
  endX: number,
  thresholdPx: number = DEFAULT_SWIPE_THRESHOLD_PX,
): -1 | 0 | 1 {
  if (!Number.isFinite(startX) || !Number.isFinite(endX)) {
    return 0;
  }

  const distance = endX - startX;
  const safeThreshold = Math.max(1, Math.abs(thresholdPx));

  if (distance <= -safeThreshold) {
    return 1;
  }

  if (distance >= safeThreshold) {
    return -1;
  }

  return 0;
}
