import { describe, expect, it } from 'vite-plus/test';
import {
  formatExperienceSubtitle,
  validateProfileData,
  type ExperienceEntry,
  type ProfileDetails,
} from './profile';
import { EXPERIENCE_ENTRIES, PROFILE_DETAILS } from './profile.data';

describe('formatExperienceSubtitle', () => {
  it('returns an in-preparation label for empty experience catalogs', () => {
    expect(formatExperienceSubtitle([])).toBe('EXPERIENCE  ·  IN PREPARATION');
  });

  it('formats the live experience catalog with earliest year and zero-padded count', () => {
    expect(formatExperienceSubtitle(EXPERIENCE_ENTRIES)).toBe('2022 — SELECTED ROLES  ·  03 ROLES');
  });

  it('uses PRESENT suffix when a role is flagged current', () => {
    const activeEntries: readonly ExperienceEntry[] = [
      {
        id: 'current',
        period: '2025 — NOW',
        startYear: 2025,
        isCurrent: true,
        role: 'Engineer',
        company: 'Example Co',
        stack: ['TypeScript'],
      },
      {
        id: 'prior',
        period: '2022 — 2025',
        startYear: 2022,
        isCurrent: false,
        role: 'Support',
        company: 'Prior Co',
        stack: ['SQL'],
      },
    ];

    expect(formatExperienceSubtitle(activeEntries)).toBe('2022 — PRESENT  ·  02 ROLES');
  });

  it('uses SELECTED ROLES suffix when no role is flagged current', () => {
    const pastOnly: readonly ExperienceEntry[] = [
      {
        id: 'past',
        period: '2021 — 2023',
        startYear: 2021,
        isCurrent: false,
        role: 'Engineer',
        company: 'Example Co',
        stack: ['TypeScript'],
      },
    ];

    expect(formatExperienceSubtitle(pastOnly)).toBe('2021 — SELECTED ROLES  ·  01 ROLES');
  });
});

describe('validateProfileData', () => {
  it('accepts the live profile data module without issues', () => {
    expect(validateProfileData(PROFILE_DETAILS, EXPERIENCE_ENTRIES)).toEqual([]);
  });

  it('flags empty required fields and unsafe resume URLs', () => {
    const invalidProfile: ProfileDetails = {
      disciplines: '  ',
      resumeHref: 'javascript:alert(1)',
    };
    const invalidEntries: readonly ExperienceEntry[] = [
      {
        id: 'bad',
        period: '',
        startYear: 2024,
        isCurrent: true,
        role: ' ',
        company: '',
        stack: [],
      },
    ];

    const issues = validateProfileData(invalidProfile, invalidEntries);

    expect(issues.map((issue) => issue.field)).toEqual([
      'profile.disciplines',
      'profile.resumeHref',
      'experience[0].period',
      'experience[0].role',
      'experience[0].company',
    ]);
  });
});
