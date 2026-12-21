import { describe, expect, it } from 'vite-plus/test';
import type { ProjectEntry } from '../content/types';
import { formatExternalHostLabel, getCaseStudyContext } from './caseStudy';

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

describe('formatExternalHostLabel', () => {
  it('formats HTTPS hostnames without www and falls back cleanly for internal links', () => {
    expect(formatExternalHostLabel('https://www.vero.example/demo', 'Live site')).toBe(
      'VERO.EXAMPLE',
    );
    expect(formatExternalHostLabel('/work/vero-archive', 'Case notes')).toBe('CASE NOTES');
  });
});
