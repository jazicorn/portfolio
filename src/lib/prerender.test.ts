import { describe, expect, it } from 'vite-plus/test';
import { ROUTES } from '../config/site';
import type { ProjectEntry } from '../content/types';
import { getPrerenderPages, shouldPrerenderPath } from './prerender';

function createFixtureProject(overrides: Partial<ProjectEntry> = {}): ProjectEntry {
  return {
    slug: 'sample-project',
    title: 'Sample Project',
    summary: 'Concise summary.',
    year: 2026,
    role: 'Engineer',
    status: 'published',
    featured: false,
    tags: ['TypeScript'],
    links: [],
    sections: [],
    ...overrides,
  };
}

describe('getPrerenderPages', () => {
  it('includes all static routes when no projects are published', () => {
    const pages = getPrerenderPages([]);

    expect(pages).toEqual([
      { path: ROUTES.home },
      { path: ROUTES.work },
      { path: ROUTES.about },
      { path: ROUTES.contact },
    ]);
  });

  it('appends published project routes in display order while excluding drafts and coming-soon entries', () => {
    const entries: readonly ProjectEntry[] = [
      createFixtureProject({ slug: 'beta-app', title: 'Beta', year: 2025 }),
      createFixtureProject({ slug: 'alpha-app', title: 'Alpha', year: 2026 }),
      createFixtureProject({ slug: 'upcoming-app', title: 'Upcoming', status: 'coming-soon' }),
      createFixtureProject({ slug: 'hidden-draft', title: 'Draft', status: 'draft' }),
    ];

    const pages = getPrerenderPages(entries);

    expect(pages).toEqual([
      { path: ROUTES.home },
      { path: ROUTES.work },
      { path: ROUTES.about },
      { path: ROUTES.contact },
      { path: '/work/alpha-app' },
      { path: '/work/beta-app' },
    ]);
  });

  it('deduplicates repeated project slugs cleanly', () => {
    const entries: readonly ProjectEntry[] = [
      createFixtureProject({ slug: 'dup-app', title: 'First' }),
      createFixtureProject({ slug: 'DUP-APP', title: 'Second' }),
    ];

    const pages = getPrerenderPages(entries);

    expect(pages.filter((page) => page.path === '/work/dup-app')).toHaveLength(1);
  });
});

describe('shouldPrerenderPath', () => {
  it('allows application HTML routes and case study slugs', () => {
    expect(shouldPrerenderPath('/')).toBe(true);
    expect(shouldPrerenderPath('/work')).toBe(true);
    expect(shouldPrerenderPath('/work/vero-archive')).toBe(true);
    expect(shouldPrerenderPath('/about')).toBe(true);
    expect(shouldPrerenderPath('/contact')).toBe(true);
  });

  it('skips static non-HTML downloads and media assets including query strings', () => {
    expect(shouldPrerenderPath('/resume-preview.pdf')).toBe(false);
    expect(shouldPrerenderPath('/resume.pdf?v=2')).toBe(false);
    expect(shouldPrerenderPath('/videos/hero-mascot-loop.mp4')).toBe(false);
    expect(shouldPrerenderPath('/favicon.svg')).toBe(false);
    expect(shouldPrerenderPath('/sitemap.xml')).toBe(false);
    expect(shouldPrerenderPath('')).toBe(false);
  });
});
