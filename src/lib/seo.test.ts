import { describe, expect, it } from 'vite-plus/test';
import { SITE_META } from '../config/site';
import { buildCanonicalUrl, buildPageHead, formatPageTitle } from './seo';

describe('formatPageTitle', () => {
  it('returns the base site title when no page title is provided', () => {
    expect(formatPageTitle()).toBe(SITE_META.title);
    expect(formatPageTitle('   ')).toBe(SITE_META.title);
  });

  it('avoids duplicating the site title when page title matches it', () => {
    expect(formatPageTitle(SITE_META.title)).toBe(SITE_META.title);
  });

  it('formats distinct page titles with the configured separator and site title', () => {
    expect(formatPageTitle('Work')).toBe(`Work ${SITE_META.titleSeparator} ${SITE_META.title}`);
  });
});

describe('buildCanonicalUrl', () => {
  it('returns the origin root for empty or root pathnames', () => {
    expect(buildCanonicalUrl('/')).toBe(`${SITE_META.origin}/`);
    expect(buildCanonicalUrl('   ')).toBe(`${SITE_META.origin}/`);
  });

  it('normalizes subpaths with or without a leading slash', () => {
    expect(buildCanonicalUrl('/work')).toBe(`${SITE_META.origin}/work`);
    expect(buildCanonicalUrl('about')).toBe(`${SITE_META.origin}/about`);
  });
});

describe('buildPageHead', () => {
  it('falls back to site defaults and omits canonical link when pathname is absent', () => {
    const head = buildPageHead();

    expect(head.meta).toEqual([
      { title: SITE_META.title },
      { name: 'description', content: SITE_META.description },
    ]);
    expect(head.links).toEqual([]);
  });

  it('builds custom page metadata and canonical link when provided', () => {
    const head = buildPageHead({
      title: 'Projects',
      description: 'Selected engineering work.',
      pathname: '/projects',
    });

    expect(head.meta).toEqual([
      { title: `Projects ${SITE_META.titleSeparator} ${SITE_META.title}` },
      { name: 'description', content: 'Selected engineering work.' },
    ]);
    expect(head.links).toEqual([{ rel: 'canonical', href: `${SITE_META.origin}/projects` }]);
  });
});
