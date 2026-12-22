import type { AnyRouteMatch } from '@tanstack/react-router';
import type { JSX } from 'react';
import { PAGE_TITLES, ROUTES, SITE_ASSETS, SITE_META, SITE_PREVIEW } from '../config/site';
import { getStatusPageConfig, resolveHttpStatusCode } from './statusPages';

export type OpenGraphType = 'website' | 'article';
type HeadMatch = Pick<AnyRouteMatch, 'status' | 'error' | '_notFound'>;

export interface PageHeadOptions {
  readonly title?: string;
  readonly description?: string;
  readonly pathname?: string;
  readonly ogType?: OpenGraphType;
  readonly imagePath?: string;
  readonly imageAlt?: string;
  /** Skips the `— site` suffix when the caller already supplies the complete brand title. */
  readonly appendSiteTitle?: boolean;
}

export type HeadMetaEntry =
  | { readonly title: string }
  | { readonly name: string; readonly content: string }
  | { readonly property: string; readonly content: string };

export type SiteIconLinkEntry =
  | { readonly rel: 'icon'; readonly href: string; readonly sizes: string; readonly type?: string }
  | { readonly rel: 'apple-touch-icon'; readonly href: string; readonly sizes: string };

export interface HeadLinkEntry {
  readonly rel: 'canonical';
  readonly href: string;
}

export type PageHeadScriptEntry = JSX.IntrinsicElements['script'];

export interface PageHeadResult {
  readonly meta: HeadMetaEntry[];
  readonly links: HeadLinkEntry[];
  readonly scripts?: PageHeadScriptEntry[];
}

const PREVIEW_MIME_TYPE = 'image/jpeg';
const PREVIEW_URL = buildAbsoluteAssetUrl(SITE_PREVIEW.src);
const PNG_MIME_TYPE = 'image/png';
const ICON_SIZES = {
  any: 'any',
  tab32: '32x32',
  tab96: '96x96',
  tab16: '16x16',
  appleTouch: '180x180',
} as const;

/**
 * Returns the canonical favicon and Apple Touch Icon link descriptors for the root document head.
 */
export function buildSiteIconLinks(): readonly SiteIconLinkEntry[] {
  return [
    { rel: 'icon', href: SITE_ASSETS.faviconIco, sizes: ICON_SIZES.any },
    {
      rel: 'icon',
      type: PNG_MIME_TYPE,
      sizes: ICON_SIZES.tab32,
      href: SITE_ASSETS.favicon32,
    },
    {
      // Google renders result favicons from a square icon whose size is a multiple of 48px.
      rel: 'icon',
      type: PNG_MIME_TYPE,
      sizes: ICON_SIZES.tab96,
      href: SITE_ASSETS.favicon96,
    },
    {
      rel: 'icon',
      type: PNG_MIME_TYPE,
      sizes: ICON_SIZES.tab16,
      href: SITE_ASSETS.favicon16,
    },
    {
      rel: 'apple-touch-icon',
      sizes: ICON_SIZES.appleTouch,
      href: SITE_ASSETS.appleTouchIcon,
    },
  ];
}

/**
 * Formats a page title, appending the site suffix unless the title is already the complete brand
 * title or already names the site.
 */
export function formatPageTitle(
  pageTitle?: string,
  { appendSiteTitle = true }: { readonly appendSiteTitle?: boolean } = {},
): string {
  const trimmedTitle = pageTitle?.trim();

  if (!trimmedTitle) return SITE_META.title;
  if (!appendSiteTitle) return trimmedTitle;
  if (trimmedTitle.includes(SITE_META.title)) return trimmedTitle;

  return `${trimmedTitle} ${SITE_META.titleSeparator} ${SITE_META.title}`;
}

/**
 * Builds a canonical URL from a route pathname using the configured site origin.
 */
export function buildCanonicalUrl(pathname: string): string {
  const trimmedPath = pathname.trim();

  if (!trimmedPath || trimmedPath === '/') {
    return `${SITE_META.origin}/`;
  }

  const normalizedPath = trimmedPath.startsWith('/') ? trimmedPath : `/${trimmedPath}`;
  return `${SITE_META.origin}${normalizedPath}`;
}

/**
 * Resolves an absolute Open Graph image URL from a root-relative path or HTTPS URL.
 */
export function buildAbsoluteAssetUrl(assetPath: string): string {
  const trimmed = assetPath.trim();

  if (trimmed.startsWith('https://')) {
    return trimmed;
  }

  return buildCanonicalUrl(trimmed || SITE_ASSETS.ogImage);
}

export interface StaticPageHeadOptions {
  /** Route-specific structured data that must render in the document head. */
  readonly scripts?: readonly PageHeadScriptEntry[];
  readonly appendSiteTitle?: boolean;
}

/** Bind each static route's title and canonical path to the same site configuration key. */
export function createStaticPageHead(
  page: keyof typeof ROUTES,
  description?: string,
  options: StaticPageHeadOptions = {},
): ({ match }: { readonly match: HeadMatch }) => PageHeadResult {
  return ({ match }) => {
    const errorHead = getRouteErrorHead(match);
    if (errorHead) return errorHead;

    const head = buildPageHead({
      title: PAGE_TITLES[page],
      pathname: ROUTES[page],
      description,
      appendSiteTitle: options.appendSiteTitle,
    });

    return options.scripts ? { ...head, scripts: [...options.scripts] } : head;
  };
}

/** Builds document metadata, social cards and an optional canonical link. */
export function buildPageHead(options: PageHeadOptions = {}): PageHeadResult {
  const title = formatPageTitle(options.title, { appendSiteTitle: options.appendSiteTitle });
  const description = options.description?.trim() || SITE_META.description;
  const ogType: OpenGraphType = options.ogType ?? 'website';
  const canonicalUrl = options.pathname ? buildCanonicalUrl(options.pathname) : undefined;

  const meta: HeadMetaEntry[] = [
    { title },
    { name: 'description', content: description },
    { property: 'og:site_name', content: SITE_META.title },
    { property: 'og:locale', content: SITE_META.ogLocale },
    { property: 'og:type', content: ogType },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    ...(canonicalUrl ? [{ property: 'og:url', content: canonicalUrl } as const] : []),
    ...buildImageMeta(options),
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: title },
    { name: 'twitter:description', content: description },
  ];

  const links: HeadLinkEntry[] = canonicalUrl ? [{ rel: 'canonical', href: canonicalUrl }] : [];

  return { meta, links };
}

function buildImageMeta(options: PageHeadOptions): HeadMetaEntry[] {
  const imageUrl = options.imagePath ? buildAbsoluteAssetUrl(options.imagePath) : PREVIEW_URL;
  const isSitePreview = imageUrl === PREVIEW_URL;
  const alt = options.imageAlt?.trim() || (isSitePreview ? SITE_PREVIEW.alt : undefined);
  const tags: HeadMetaEntry[] = [{ property: 'og:image', content: imageUrl }];

  if (isSitePreview) {
    tags.push(
      { property: 'og:image:type', content: PREVIEW_MIME_TYPE },
      { property: 'og:image:width', content: String(SITE_PREVIEW.width) },
      { property: 'og:image:height', content: String(SITE_PREVIEW.height) },
    );
  }
  tags.push({ name: 'twitter:image', content: imageUrl });
  if (alt) {
    tags.push(
      { property: 'og:image:alt', content: alt },
      { name: 'twitter:image:alt', content: alt },
    );
  }
  return tags;
}

/** A failed route must not advertise the requested resource as a canonical page. */
export function getRouteErrorHead(match: HeadMatch): PageHeadResult | undefined {
  // TanStack keeps the root shell successful when it handles a global 404.
  const missing = match._notFound || match.status === 'notFound';
  if (!missing && match.status !== 'error') return undefined;

  const code = missing ? 404 : resolveHttpStatusCode(match.error);
  const { heading, description } = getStatusPageConfig(code);
  const meta: HeadMetaEntry[] = [
    { title: formatPageTitle(`${code} ${SITE_META.titleSeparator} ${heading}`) },
    { name: 'description', content: description },
  ];
  // Temporary server failures rely on their HTTP status, not a lasting removal directive.
  if (code === 403 || code === 404) meta.push({ name: 'robots', content: 'noindex' });
  return { meta, links: [] };
}
