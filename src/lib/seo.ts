import { SITE_META } from '../config/site';

export interface PageHeadOptions {
  readonly title?: string;
  readonly description?: string;
  readonly pathname?: string;
}

export type HeadMetaEntry =
  | { readonly title: string }
  | { readonly name: string; readonly content: string };

export interface HeadLinkEntry {
  readonly rel: 'canonical';
  readonly href: string;
}

export interface PageHeadResult {
  readonly meta: readonly HeadMetaEntry[];
  readonly links: readonly HeadLinkEntry[];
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
 * Builds consistent TanStack Router head metadata and optional canonical link entries.
 */
export function buildPageHead(options: PageHeadOptions = {}): PageHeadResult {
  const title = formatPageTitle(options.title);
  const description = options.description?.trim() || SITE_META.description;

  const meta: HeadMetaEntry[] = [{ title }, { name: 'description', content: description }];
  const links: HeadLinkEntry[] = options.pathname
    ? [{ rel: 'canonical', href: buildCanonicalUrl(options.pathname) }]
    : [];

  return { meta, links };
}
