import { describe, expect, it } from 'vite-plus/test';
import {
  findProjectBySlug,
  getArchiveProjects,
  getFeaturedProjects,
  getHomeArchiveProjects,
  isProjectNavigable,
  isSafeProjectHref,
  listNavigableProjects,
  listProjects,
  listProjectTags,
  validateProjectCatalog,
} from './projects';
import { PROJECTS } from './projects.data';
import type { ProjectEntry } from './types';

function createFixtureProject(overrides: Partial<ProjectEntry> = {}): ProjectEntry {
  return {
    slug: 'sample-project',
    title: 'Sample Project',
    summary: 'Concise engineering summary.',
    year: 2026,
    role: 'Lead Engineer',
    status: 'published',
    featured: false,
    tags: ['TypeScript'],
    links: [{ label: 'Live site', href: 'https://example.com', kind: 'live' }],
    sections: [{ heading: 'Overview', paragraphs: ['System architecture notes.'] }],
    ...overrides,
  };
}

describe('listProjects', () => {
  it('filters out drafts, sorts deterministically, and preserves input order', () => {
    const beta = createFixtureProject({ slug: 'beta', title: 'Beta', year: 2025 });
    const alpha = createFixtureProject({ slug: 'alpha', title: 'Alpha', year: 2025 });
    const newest = createFixtureProject({ slug: 'newest', title: 'Newest', year: 2026 });
    const pinned = createFixtureProject({
      slug: 'pinned',
      title: 'Pinned',
      year: 2024,
      sortOrder: 1,
    });
    const draft = createFixtureProject({
      slug: 'hidden-draft',
      title: 'Draft',
      year: 2026,
      status: 'draft',
    });
    const input = [beta, alpha, draft, newest, pinned];

    const result = listProjects(input);

    expect(result.map((project) => project.slug)).toEqual(['pinned', 'newest', 'alpha', 'beta']);
    expect(input.map((project) => project.slug)).toEqual([
      'beta',
      'alpha',
      'hidden-draft',
      'newest',
      'pinned',
    ]);
  });

  it('includes coming-soon entries in visible lists while excluding them from navigable routes', () => {
    const live = createFixtureProject({ slug: 'live-app', status: 'published' });
    const upcoming = createFixtureProject({ slug: 'soon-app', status: 'coming-soon' });
    const draft = createFixtureProject({ slug: 'draft-app', status: 'draft' });

    expect(listProjects([live, upcoming, draft]).map((p) => p.slug)).toEqual([
      'live-app',
      'soon-app',
    ]);
    expect(listNavigableProjects([live, upcoming, draft]).map((p) => p.slug)).toEqual(['live-app']);
    expect(isProjectNavigable(live)).toBe(true);
    expect(isProjectNavigable(upcoming)).toBe(false);
    expect(findProjectBySlug('soon-app', [live, upcoming, draft])).toBeUndefined();
  });
});

describe('getFeaturedProjects', () => {
  it('returns only published and featured entries in display order', () => {
    const featuredPublished = createFixtureProject({
      slug: 'featured-live',
      title: 'Featured Live',
      featured: true,
      status: 'published',
    });
    const featuredDraft = createFixtureProject({
      slug: 'featured-draft',
      title: 'Featured Draft',
      featured: true,
      status: 'draft',
    });
    const regularPublished = createFixtureProject({
      slug: 'regular-live',
      title: 'Regular Live',
      featured: false,
      status: 'published',
    });

    const result = getFeaturedProjects([regularPublished, featuredDraft, featuredPublished]);

    expect(result.map((project) => project.slug)).toEqual(['featured-live']);
  });
});

describe('getArchiveProjects', () => {
  it('returns only published non-featured entries in display order', () => {
    const featuredPublished = createFixtureProject({
      slug: 'featured-live',
      featured: true,
      status: 'published',
    });
    const archiveDraft = createFixtureProject({
      slug: 'archive-draft',
      featured: false,
      status: 'draft',
    });
    const archivePublished = createFixtureProject({
      slug: 'archive-live',
      featured: false,
      status: 'published',
    });

    const result = getArchiveProjects([featuredPublished, archiveDraft, archivePublished]);

    expect(result.map((project) => project.slug)).toEqual(['archive-live']);
  });
});

describe('getHomeArchiveProjects', () => {
  it('returns an empty list when 4 or fewer visible projects exist', () => {
    const fourEntries = [
      createFixtureProject({ slug: 'one', featured: true, sortOrder: 1 }),
      createFixtureProject({ slug: 'two', featured: true, sortOrder: 2 }),
      createFixtureProject({ slug: 'three', featured: true, sortOrder: 3 }),
      createFixtureProject({ slug: 'four', featured: false, sortOrder: 4 }),
    ];

    expect(getHomeArchiveProjects(fourEntries)).toEqual([]);
    expect(getHomeArchiveProjects(PROJECTS)).toEqual([]);
  });

  it('surfaces archive or overflow projects once more than 4 visible projects exist', () => {
    const fiveWithArchive = [
      createFixtureProject({ slug: 'one', featured: true, sortOrder: 1 }),
      createFixtureProject({ slug: 'two', featured: true, sortOrder: 2 }),
      createFixtureProject({ slug: 'three', featured: true, sortOrder: 3 }),
      createFixtureProject({ slug: 'four', featured: true, sortOrder: 4 }),
      createFixtureProject({ slug: 'five', featured: false, sortOrder: 5 }),
    ];
    const fiveAllFeatured = fiveWithArchive.map((entry) => ({ ...entry, featured: true }));

    expect(getHomeArchiveProjects(fiveWithArchive).map((project) => project.slug)).toEqual([
      'five',
    ]);
    expect(getHomeArchiveProjects(fiveAllFeatured).map((project) => project.slug)).toEqual([
      'five',
    ]);
  });
});

describe('findProjectBySlug', () => {
  it('matches published projects case-insensitively and ignores drafts or invalid slugs', () => {
    const published = createFixtureProject({ slug: 'edge-router', status: 'published' });
    const draft = createFixtureProject({ slug: 'secret-draft', status: 'draft' });
    const entries = [published, draft];

    expect(findProjectBySlug('  EDGE-ROUTER  ', entries)).toEqual(published);
    expect(findProjectBySlug('secret-draft', entries)).toBeUndefined();
    expect(findProjectBySlug('missing-slug', entries)).toBeUndefined();
    expect(findProjectBySlug('   ', entries)).toBeUndefined();
    expect(findProjectBySlug('../etc/passwd', entries)).toBeUndefined();
  });
});

describe('listProjectTags', () => {
  it('deduplicates and alphabetically sorts tags from published projects only', () => {
    const first = createFixtureProject({
      slug: 'first',
      tags: ['Cloudflare', ' React ', 'TypeScript'],
    });
    const second = createFixtureProject({
      slug: 'second',
      tags: ['react', 'WebGL', '  '],
    });
    const draft = createFixtureProject({
      slug: 'draft-entry',
      status: 'draft',
      tags: ['UnpublishedTag'],
    });

    const tags = listProjectTags([first, second, draft]);

    expect(tags).toEqual(['Cloudflare', 'React', 'TypeScript', 'WebGL']);
  });
});

describe('isSafeProjectHref', () => {
  it('accepts https URLs and root-relative paths while rejecting unsafe schemes', () => {
    expect(isSafeProjectHref('https://jazicorn.dev/work')).toBe(true);
    expect(isSafeProjectHref('/work/example')).toBe(true);
    expect(isSafeProjectHref('http://insecure.example')).toBe(false);
    expect(isSafeProjectHref('javascript:alert(1)')).toBe(false);
    expect(isSafeProjectHref('//protocol-relative.example')).toBe(false);
    expect(isSafeProjectHref('   ')).toBe(false);
  });
});

describe('validateProjectCatalog', () => {
  it('returns no issues for a valid catalog', () => {
    const validEntries = [
      createFixtureProject({ slug: 'first-project', year: 2026 }),
      createFixtureProject({
        slug: 'second-project',
        year: 2025,
        links: [{ label: 'Notes', href: '/about', kind: 'case-study' }],
      }),
    ];

    expect(validateProjectCatalog(validEntries)).toEqual([]);
  });

  it('reports duplicate slugs, malformed slugs, empty fields, invalid years, and unsafe links', () => {
    const invalidEntries = [
      createFixtureProject({ slug: 'dup-slug' }),
      createFixtureProject({
        slug: 'DUP-SLUG',
        title: '   ',
        summary: '',
        role: '',
        year: 1995,
        links: [{ label: '', href: 'javascript:void(0)', kind: 'live' }],
      }),
      createFixtureProject({ slug: 'bad slug!' }),
    ];

    const issues = validateProjectCatalog(invalidEntries);

    expect(issues.map((issue) => `${issue.index}:${issue.field}`)).toEqual([
      '1:slug',
      '1:title',
      '1:summary',
      '1:role',
      '1:year',
      '1:links[0].label',
      '1:links[0].href',
      '2:slug',
    ]);
  });

  it('reports unsafe figure media sources on heroMedia and gallery items', () => {
    const entriesWithUnsafeMedia = [
      createFixtureProject({
        slug: 'unsafe-media',
        heroMedia: {
          id: 'fig-01',
          label: 'FIG. 01',
          caption: 'Hero',
          tone: 'dark',
          src: 'javascript:alert(1)',
        },
        gallery: [
          {
            id: 'fig-02',
            label: 'FIG. 02',
            caption: 'Detail',
            tone: 'light',
            src: '/images/valid-detail.jpg',
          },
          {
            id: 'fig-03',
            label: 'FIG. 03',
            caption: 'Broken',
            tone: 'dark',
            src: 'http://insecure.example/image.png',
          },
        ],
      }),
    ];

    const issues = validateProjectCatalog(entriesWithUnsafeMedia);

    expect(issues.map((issue) => `${issue.index}:${issue.field}`)).toEqual([
      '0:heroMedia.src',
      '0:gallery[1].src',
    ]);
  });

  it('confirms the live PROJECTS source catalog has no validation issues', () => {
    expect(validateProjectCatalog(PROJECTS)).toEqual([]);
  });
});
