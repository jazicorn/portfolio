import { createMemoryHistory, createRouter } from '@tanstack/react-router';
import { describe, expect, it } from 'vite-plus/test';
import { SITE_ASSETS, SITE_META, SOCIAL_LINKS } from '../config/site';
import { Route as rootRoute } from '../routes/__root';
import { buildPreloaderBootstrapScript } from './preloaderState';
import {
  buildAbsoluteAssetUrl,
  buildCanonicalUrl,
  buildPageHead,
  buildSiteIconLinks,
  buildSiteStructuredData,
  buildSiteStructuredDataScript,
  formatPageTitle,
  serializeJsonLd,
} from './seo';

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

describe('buildAbsoluteAssetUrl', () => {
  it('preserves https URLs and resolves root-relative asset paths against origin', () => {
    expect(buildAbsoluteAssetUrl('https://cdn.example/cover.jpg')).toBe(
      'https://cdn.example/cover.jpg',
    );
    expect(buildAbsoluteAssetUrl(SITE_ASSETS.ogImage)).toBe(
      `${SITE_META.origin}${SITE_ASSETS.ogImage}`,
    );
  });
});

describe('buildPageHead', () => {
  it('emits site defaults, Open Graph, and Twitter Card tags while omitting canonical when pathname is absent', () => {
    const head = buildPageHead();
    const expectedImage = `${SITE_META.origin}${SITE_ASSETS.ogImage}`;

    expect(head.meta).toContainEqual({ title: SITE_META.title });
    expect(head.meta).toContainEqual({ name: 'description', content: SITE_META.description });
    expect(head.meta).toContainEqual({ property: 'og:type', content: 'website' });
    expect(head.meta).toContainEqual({ property: 'og:image', content: expectedImage });
    expect(head.meta).toContainEqual({ name: 'twitter:card', content: 'summary_large_image' });
    expect(head.meta.some((entry) => 'property' in entry && entry.property === 'og:url')).toBe(
      false,
    );
    expect(head.links).toEqual([]);
  });

  it('builds custom page metadata, article type, og:url, and canonical link when provided', () => {
    const head = buildPageHead({
      title: 'Vero Archive',
      description: 'Spatial interface systems.',
      pathname: '/work/vero-archive',
      ogType: 'article',
    });
    const expectedTitle = `Vero Archive ${SITE_META.titleSeparator} ${SITE_META.title}`;
    const expectedUrl = `${SITE_META.origin}/work/vero-archive`;

    expect(head.meta).toContainEqual({ title: expectedTitle });
    expect(head.meta).toContainEqual({ property: 'og:type', content: 'article' });
    expect(head.meta).toContainEqual({ property: 'og:url', content: expectedUrl });
    expect(head.meta).toContainEqual({ name: 'twitter:title', content: expectedTitle });
    expect(head.links).toEqual([{ rel: 'canonical', href: expectedUrl }]);
  });
});

describe('buildSiteIconLinks', () => {
  it('returns favicon.ico, 32x32 and 16x16 PNG icons, and 180x180 Apple Touch Icon links from SITE_ASSETS', () => {
    expect(buildSiteIconLinks()).toEqual([
      { rel: 'icon', href: SITE_ASSETS.faviconIco, sizes: 'any' },
      { rel: 'icon', type: 'image/png', sizes: '32x32', href: SITE_ASSETS.favicon32 },
      { rel: 'icon', type: 'image/png', sizes: '16x16', href: SITE_ASSETS.favicon16 },
      { rel: 'apple-touch-icon', sizes: '180x180', href: SITE_ASSETS.appleTouchIcon },
    ]);
  });
});

describe('structured data JSON-LD helpers', () => {
  it('registers both scripts on the resolved root match before hydration', async () => {
    const router = createRouter({ routeTree: rootRoute, history: createMemoryHistory() });
    await router.load();
    expect(router.state.matches[0]?.headScripts).toEqual([
      { children: buildPreloaderBootstrapScript() },
      buildSiteStructuredDataScript(),
    ]);
  });

  it('builds WebSite and Person graph entries from site metadata and social links', () => {
    const graph = buildSiteStructuredData();
    const [website, person] = graph['@graph'];

    expect(graph['@context']).toBe('https://schema.org');
    expect(website).toEqual({
      '@type': 'WebSite',
      '@id': `${SITE_META.origin}/#website`,
      url: `${SITE_META.origin}/`,
      name: SITE_META.title,
      description: SITE_META.description,
      inLanguage: SITE_META.lang,
    });
    expect(person).toEqual({
      '@type': 'Person',
      '@id': `${SITE_META.origin}/#person`,
      name: SITE_META.author,
      alternateName: 'Jazicorn',
      url: `${SITE_META.origin}/`,
      image: `${SITE_META.origin}${SITE_ASSETS.ogImage}`,
      sameAs: SOCIAL_LINKS.map((link) => link.href),
    });
  });

  it('escapes closing script sequences in serialized JSON-LD and builds a valid head script entry', () => {
    const escaped = serializeJsonLd({ note: '</script><script>alert(1)</script>' });
    const script = buildSiteStructuredDataScript();

    expect(escaped).not.toContain('<');
    expect(JSON.parse(escaped)).toEqual({ note: '</script><script>alert(1)</script>' });
    expect(script.type).toBe('application/ld+json');
    expect(JSON.parse(script.children)).toEqual(buildSiteStructuredData());
  });
});
