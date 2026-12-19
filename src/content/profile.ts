import { isSafeProjectHref } from './projects';
import { formatTwoDigitNumber } from '../lib/workState';

export interface ProfileDetails {
  readonly disciplines: string;
  readonly currently?: string;
  readonly nowPlaying?: string;
  readonly resumeHref?: string;
}

export interface PrincipleItem {
  readonly id: string;
  readonly titleLines: readonly [string, string];
  readonly description: string;
}

export interface ExperienceEntry {
  readonly id: string;
  readonly period: string;
  readonly startYear: number;
  readonly isCurrent: boolean;
  readonly role: string;
  readonly company: string;
  readonly stack: readonly string[];
}

export interface CapabilityGroup {
  readonly id: string;
  readonly title: string;
  readonly items: readonly string[];
}

export interface ProfileValidationIssue {
  readonly field: string;
  readonly message: string;
}

/**
 * Formats the Experience Ledger right-hand subtitle from authored entries
 * (e.g. `2019 — PRESENT  ·  04 ROLES`), falling back cleanly when empty.
 */
export function formatExperienceSubtitle(entries: readonly ExperienceEntry[]): string {
  if (entries.length === 0) {
    return 'EXPERIENCE  ·  IN PREPARATION';
  }

  let earliestYear = Number.POSITIVE_INFINITY;
  let hasCurrentRole = false;

  for (const entry of entries) {
    if (Number.isInteger(entry.startYear) && entry.startYear < earliestYear) {
      earliestYear = entry.startYear;
    }

    if (entry.isCurrent) {
      hasCurrentRole = true;
    }
  }

  const countLabel = `${formatTwoDigitNumber(entries.length)} ROLES`;

  if (!Number.isFinite(earliestYear)) {
    return `SELECTED ROLES  ·  ${countLabel}`;
  }

  const endLabel = hasCurrentRole ? 'PRESENT' : 'SELECTED ROLES';
  return `${earliestYear} — ${endLabel}  ·  ${countLabel}`;
}

/**
 * Validates profile metadata and experience entries for empty required fields and unsafe links.
 */
export function validateProfileData(
  profile: ProfileDetails,
  entries: readonly ExperienceEntry[],
): readonly ProfileValidationIssue[] {
  const issues: ProfileValidationIssue[] = [];

  if (!profile.disciplines.trim()) {
    issues.push({ field: 'profile.disciplines', message: 'Disciplines must not be empty.' });
  }

  if (profile.resumeHref !== undefined && !isSafeProjectHref(profile.resumeHref)) {
    issues.push({
      field: 'profile.resumeHref',
      message: 'Resume href must be an https:// URL or root-relative path.',
    });
  }

  for (let index = 0; index < entries.length; index += 1) {
    const entry = entries[index];

    if (!entry) {
      continue;
    }

    if (!entry.period.trim()) {
      issues.push({ field: `experience[${index}].period`, message: 'Period must not be empty.' });
    }

    if (!entry.role.trim()) {
      issues.push({ field: `experience[${index}].role`, message: 'Role must not be empty.' });
    }

    if (!entry.company.trim()) {
      issues.push({
        field: `experience[${index}].company`,
        message: 'Company must not be empty.',
      });
    }
  }

  return issues;
}
