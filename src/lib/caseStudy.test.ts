import { describe, expect, it } from 'vite-plus/test';
import type { ProjectEntry } from '../content/types';
import { formatExternalHostLabel, getCaseStudyContext, splitHeadingAccent } from './caseStudy';

function createProject(
  slug: string,
  year: number,
  status: 'published' | 'coming-soon' | 'draft' = 'published',
): ProjectEntry {
  return {
    slug,
    title: slug,
    summary: `Summary for ${slug}`,
    year,
    role: 'Lead Engineer',
    status,
    featured: true,
    tags: ['TypeScript'],
    links: [],
    sections: [],
  };
}

describe('getCaseStudyContext', () => {
  const catalog = [
    createProject('vero-archive', 2026),
    createProject('kuro-studio', 2025),
    createProject('upcoming-work', 2026, 'coming-soon'),
    createProject('draft-secret', 2026, 'draft'),
  ];

  it('resolves position and wrapping next case study for published entries', () => {
    const first = getCaseStudyContext('  VERO-ARCHIVE ', catalog);
    const last = getCaseStudyContext('kuro-studio', catalog);

    expect(first?.caseIndex).toBe(0);
    expect(first?.totalCases).toBe(2);
    expect(first?.nextProject?.slug).toBe('kuro-studio');
    expect(first?.nextCaseIndex).toBe(1);

    expect(last?.caseIndex).toBe(1);
    expect(last?.nextProject?.slug).toBe('vero-archive');
    expect(last?.nextCaseIndex).toBe(0);
  });

  it('returns null nextProject when only one published project exists', () => {
    const single = getCaseStudyContext('vero-archive', [createProject('vero-archive', 2026)]);

    expect(single?.totalCases).toBe(1);
    expect(single?.nextProject).toBeNull();
    expect(single?.nextCaseIndex).toBeNull();
  });

  it('returns undefined for coming-soon entries, drafts, missing slugs, or malformed slugs', () => {
    expect(getCaseStudyContext('upcoming-work', catalog)).toBeUndefined();
    expect(getCaseStudyContext('draft-secret', catalog)).toBeUndefined();
    expect(getCaseStudyContext('unknown', catalog)).toBeUndefined();
    expect(getCaseStudyContext('../bad', catalog)).toBeUndefined();
  });
});

describe('splitHeadingAccent', () => {
  it('splits the first case-insensitive match while preserving original casing', () => {
    expect(splitHeadingAccent('Designing clarity inside dense spatial data.', 'data.')).toEqual({
      before: 'Designing clarity inside dense spatial ',
      accent: 'data.',
      after: '',
    });

    expect(splitHeadingAccent('Built for tactile interfaces', 'TACTILE')).toEqual({
      before: 'Built for ',
      accent: 'tactile',
      after: ' interfaces',
    });
  });

  it('returns the full heading unsplit when accentWord is omitted or absent', () => {
    expect(splitHeadingAccent('System Overview')).toEqual({
      before: 'System Overview',
      accent: null,
      after: '',
    });
    expect(splitHeadingAccent('System Overview', 'missing')).toEqual({
      before: 'System Overview',
      accent: null,
      after: '',
    });
  });
});

describe('formatExternalHostLabel', () => {
  it('formats HTTPS hostnames without www and falls back cleanly for internal links', () => {
    expect(formatExternalHostLabel('https://www.vero.example/demo', 'Live site')).toBe(
      'VERO.EXAMPLE',
    );
    expect(formatExternalHostLabel('/work/vero-archive', 'Case notes')).toBe('CASE NOTES');
  });
});
