import { describe, expect, it } from 'vite-plus/test';
import type { ProjectEntry } from '../content/types';
import {
  clampSlideIndex,
  filterProjectsByTag,
  formatSlideCounter,
  formatSlideDescription,
  formatSlideFraction,
  formatTwoDigitNumber,
  getAdjacentSlideIndices,
  resolveSwipeDelta,
  stepSlideIndex,
} from './workState';

function createProject(slug: string, tags: readonly string[]): ProjectEntry {
  return {
    slug,
    title: slug,
    summary: `Summary for ${slug}`,
    year: 2026,
    role: 'Lead Engineer',
    status: 'published',
    featured: true,
    tags,
    links: [],
    sections: [],
  };
}

describe('filterProjectsByTag', () => {
  const sampleProjects = [
    createProject('vero-archive', ['TypeScript', 'WebGL']),
    createProject('nori-audio', ['WebAudio', 'GLSL']),
    createProject('koto-kit', ['Design Systems', 'TypeScript']),
  ];

  it('returns all projects when activeTag is null or blank', () => {
    expect(filterProjectsByTag(sampleProjects, null)).toEqual(sampleProjects);
    expect(filterProjectsByTag(sampleProjects, '   ')).toEqual(sampleProjects);
  });

  it('matches tags case-insensitively without mutating input', () => {
    const filtered = filterProjectsByTag(sampleProjects, 'typescript');

    expect(filtered.map((project) => project.slug)).toEqual(['vero-archive', 'koto-kit']);
    expect(sampleProjects).toHaveLength(3);
  });

  it('returns an empty list when no project carries the tag', () => {
    expect(filterProjectsByTag(sampleProjects, 'Rust')).toEqual([]);
  });
});

describe('slide index navigation helpers', () => {
  it('clamps out-of-range and empty indices safely', () => {
    expect(clampSlideIndex(4, 0)).toBe(0);
    expect(clampSlideIndex(-2, 5)).toBe(0);
    expect(clampSlideIndex(9, 3)).toBe(2);
    expect(clampSlideIndex(1, 3)).toBe(1);
  });

  it('wraps forward and backward around catalog boundaries', () => {
    expect(stepSlideIndex(0, 4, -1)).toBe(3);
    expect(stepSlideIndex(3, 4, 1)).toBe(0);
    expect(stepSlideIndex(1, 4, 1)).toBe(2);
    expect(stepSlideIndex(0, 0, 1)).toBe(0);
  });

  it('returns null adjacent indices for empty and single-item catalogs', () => {
    expect(getAdjacentSlideIndices(0, 0)).toEqual({ prevIndex: null, nextIndex: null });
    expect(getAdjacentSlideIndices(0, 1)).toEqual({ prevIndex: null, nextIndex: null });
    expect(getAdjacentSlideIndices(0, 3)).toEqual({ prevIndex: 2, nextIndex: 1 });
  });
});

describe('slide formatting helpers', () => {
  it('distinguishes identically named projects and uses the filtered catalog size', () => {
    expect(formatSlideDescription('Coming soon', 1, 4)).toBe('Coming soon, project 2 of 4');
    expect(formatSlideDescription('Coming soon', 2, 4)).toBe('Coming soon, project 3 of 4');
    expect(formatSlideDescription('Portfolio', 0, 1)).toBe('Portfolio, project 1 of 1');
  });

  it('formats zero-padded counters and fractions', () => {
    expect(formatTwoDigitNumber(4)).toBe('04');
    expect(formatSlideCounter(1, 5)).toBe('02 OF 05');
    expect(formatSlideFraction(1, 5)).toBe('02 / 05');
    expect(formatSlideCounter(0, 0)).toBe('00 OF 00');
    expect(formatSlideFraction(0, 0)).toBe('00 / 00');
  });
});

describe('resolveSwipeDelta', () => {
  it('advances on left drag, retreats on right drag, and ignores short drags', () => {
    expect(resolveSwipeDelta(300, 220, 48)).toBe(1);
    expect(resolveSwipeDelta(200, 270, 48)).toBe(-1);
    expect(resolveSwipeDelta(200, 220, 48)).toBe(0);
    expect(resolveSwipeDelta(Number.NaN, 100, 48)).toBe(0);
  });
});
