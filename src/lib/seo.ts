import { SITE_ASSETS, SITE_META } from '../config/site';

export type OpenGraphType = 'website' | 'article';

export interface PageHeadOptions {
  readonly title?: string;
  readonly description?: string;
  readonly pathname?: string;
  readonly ogType?: OpenGraphType;
  readonly imagePath?: string;
  readonly imageAlt?: string;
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

export interface PageHeadResult {
  readonly meta: readonly HeadMetaEntry[];
  readonly links: readonly HeadLinkEntry[];
}

const OG_IMAGE_WIDTH = '1200';
const OG_IMAGE_HEIGHT = '630';
const DEFAULT_OG_IMAGE_ALT = `${SITE_META.title} — ${SITE_META.author} portfolio preview`;
const PNG_MIME_TYPE = 'image/png';
const ICON_SIZES = {
  any: 'any',
  tab32: '32x32',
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
 * Formats a page title with the site suffix when a distinct page title is given.
 */
export function formatPageTitle(pageTitle?: string): string {
  const trimmedTitle = pageTitle?.trim();

  if (!trimmedTitle || trimmedTitle === SITE_META.title) {
    return SITE_META.title;
  }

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

/**
 * Builds consistent TanStack Router head metadata (title, description, Open Graph, Twitter Card)
 * and optional canonical link entries.
 */
export function buildPageHead(options: PageHeadOptions = {}): PageHeadResult {
  const title = formatPageTitle(options.title);
  const description = options.description?.trim() || SITE_META.description;
  const ogType: OpenGraphType = options.ogType ?? 'website';
  const canonicalUrl = options.pathname ? buildCanonicalUrl(options.pathname) : undefined;
  const imageUrl = buildAbsoluteAssetUrl(options.imagePath ?? SITE_ASSETS.ogImage);
  const imageAlt = options.imageAlt?.trim() || DEFAULT_OG_IMAGE_ALT;

  const meta: HeadMetaEntry[] = [
    { title },
    { name: 'description', content: description },
    { property: 'og:site_name', content: SITE_META.title },
    { property: 'og:type', content: ogType },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    ...(canonicalUrl ? [{ property: 'og:url', content: canonicalUrl } as const] : []),
    { property: 'og:image', content: imageUrl },
    { property: 'og:image:width', content: OG_IMAGE_WIDTH },
    { property: 'og:image:height', content: OG_IMAGE_HEIGHT },
    { property: 'og:image:alt', content: imageAlt },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: title },
    { name: 'twitter:description', content: description },
    { name: 'twitter:image', content: imageUrl },
  ];

  const links: HeadLinkEntry[] = canonicalUrl ? [{ rel: 'canonical', href: canonicalUrl }] : [];

  return { meta, links };
}
