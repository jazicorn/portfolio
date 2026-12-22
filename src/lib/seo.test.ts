import { createMemoryHistory, HeadContent, RouterContextProvider } from '@tanstack/react-router';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vite-plus/test';
import {
  getProjectPath,
  PAGE_TITLES,
  ROUTES,
  SITE_ASSETS,
  SITE_META,
  SITE_PREVIEW,
} from '../config/site';
import { listNavigableProjects } from '../content/projects';
import { PROJECTS } from '../content/projects.data';
import { getRouter } from '../router';
import { buildPreloaderBootstrapScript } from './preloaderState';
import { getPrerenderPages } from './prerender';
import {
  buildAbsoluteAssetUrl,
  buildCanonicalUrl,
  buildPageHead,
  buildSiteIconLinks,
  formatPageTitle,
  getRouteErrorHead,
} from './seo';
import { buildSiteStructuredData, buildStructuredDataScript } from './structuredData';

// Vitest replaces CSS imports with empty strings, including Vite's stylesheet URL.
vi.mock('../styles/global.css?url', () => ({ default: '/assets/global.css' }));

async function loadRoute(path: string) {
  const router = getRouter();
  router.update({ ...router.options, history: createMemoryHistory({ initialEntries: [path] }) });
  await router.load();
  return router;
}

function renderHead(router: ReturnType<typeof getRouter>) {
  return renderToStaticMarkup(
    createElement(RouterContextProvider, { router, children: createElement(HeadContent) }),
  );
}

async function readIndexableTitle({ path }: { readonly path: string }) {
  const html = renderHead(await loadRoute(path));
  const url = `${SITE_META.origin}${path}`;
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  expect(html.match(/<title>/g)).toHaveLength(1);
  expect(html.match(/rel="canonical"/g)).toHaveLength(1);
  expect(html).toContain(`rel="canonical" href="${url}"`);
  expect(html).toContain(`property="og:url" content="${url}"`);
  expect(html).not.toContain('noindex');
  expect(title).toBeTruthy();
  expect(html).toContain(`property="og:title" content="${title}"`);
  expect(html).toContain(`name="twitter:title" content="${title}"`);
  return title;
}

describe('resolved document metadata', () => {
  it('registers both root scripts before hydration', async () => {
    const router = await loadRoute(ROUTES.home);
    expect(router.state.matches[0]?.headScripts).toEqual([
      { children: buildPreloaderBootstrapScript() },
      buildStructuredDataScript(buildSiteStructuredData()),
    ]);
  });

  it('gives every sitemap page a distinct title and one matching canonical and social URL', async () => {
    const pages = getPrerenderPages();
    const titles = await Promise.all(pages.map(readIndexableTitle));
    expect(new Set(titles).size).toBe(pages.length);
  });

  it.each(listNavigableProjects())(
    'publishes article metadata only on the $slug detail page',
    async (project) => {
      const router = await loadRoute(getProjectPath(project.slug));
      const html = renderHead(router);
      expect(html).toContain('property="og:type" content="article"');
      expect(html).toContain('"@type":"Article"');
      expect(html).toContain('"@type":"BreadcrumbList"');

      router.history.push(ROUTES.work);
      await router.load();
      const work = renderHead(router);
      expect(work).not.toContain('"@type":"Article"');
      expect(work).not.toContain('"@type":"BreadcrumbList"');
      expect(work).toContain('property="og:type" content="website"');
    },
  );

  it('describes the Info route as the author profile page', async () => {
    const html = renderHead(await loadRoute(ROUTES.about));
    expect(html).toContain('"@type":"ProfilePage"');
    expect(html).not.toContain('"@type":"Article"');
  });

  it.each([
    '/missing-page',
    '/work/unknown-project',
    ...PROJECTS.filter((project) => project.status !== 'published').map((project) =>
      getProjectPath(project.slug),
    ),
  ])('keeps %s out of search and restores indexable metadata on navigation', async (path) => {
    const router = await loadRoute(path);
    const html = renderHead(router);
    expect(router._serverResult).toMatchObject({ type: 'render', status: 404 });
    expect(html).toMatch(/<title>404/);
    expect(html).toContain('name="robots" content="noindex"');
    expect(html).not.toContain('rel="canonical"');
    expect(html).not.toContain('property="og:url"');
    expect(html).not.toContain('"@type":"Article"');

    router.history.push(ROUTES.home);
    await router.load();
    const home = renderHead(router);
    expect(router._serverResult).toMatchObject({ type: 'render', status: 200 });
    expect(home).not.toContain('noindex');
    expect(home).toContain(`rel="canonical" href="${SITE_META.origin}/"`);
    expect(home).toContain(`<title>${PAGE_TITLES.home}</title>`);
  });
});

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

  it('leaves a complete brand title alone when the site suffix is disabled', () => {
    expect(formatPageTitle(PAGE_TITLES.home, { appendSiteTitle: false })).toBe(PAGE_TITLES.home);
    expect(PAGE_TITLES.home.startsWith(SITE_META.alias)).toBe(true);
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
    expect(head.meta).toContainEqual({ property: 'og:locale', content: SITE_META.ogLocale });
    expect(head.meta).toContainEqual({ property: 'og:image:type', content: 'image/jpeg' });
    expect(head.meta).toContainEqual({ property: 'og:image:alt', content: SITE_PREVIEW.alt });
    expect(head.meta).toContainEqual({ name: 'twitter:image:alt', content: SITE_PREVIEW.alt });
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
  it('returns favicon.ico, 96x96, 32x32 and 16x16 PNG icons, and 180x180 Apple Touch Icon links from SITE_ASSETS', () => {
    expect(buildSiteIconLinks()).toEqual([
      { rel: 'icon', href: SITE_ASSETS.faviconIco, sizes: 'any' },
      { rel: 'icon', type: 'image/png', sizes: '32x32', href: SITE_ASSETS.favicon32 },
      { rel: 'icon', type: 'image/png', sizes: '96x96', href: SITE_ASSETS.favicon96 },
      { rel: 'icon', type: 'image/png', sizes: '16x16', href: SITE_ASSETS.favicon16 },
      { rel: 'apple-touch-icon', sizes: '180x180', href: SITE_ASSETS.appleTouchIcon },
    ]);
  });
});

describe('getRouteErrorHead', () => {
  it.each([500, 503])('does not request removal for a temporary %i failure', (status) => {
    const head = getRouteErrorHead({ status: 'error', error: { status } });
    expect(head?.links).toEqual([]);
    expect(head?.meta).not.toContainEqual({ name: 'robots', content: 'noindex' });
  });
});
