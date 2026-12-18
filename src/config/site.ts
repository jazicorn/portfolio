/**
 * Core site-wide metadata and route path constants for jazicorn.dev.
 */
export const SITE_META = {
  title: 'jazicorn.dev',
  titleSeparator: '—',
  description: 'Personal developer portfolio of Jasmine Anderson (Jazicorn).',
  lang: 'en',
  origin: 'https://jazicorn.dev',
} as const;

/**
 * Named application routes used for links and canonical URL generation.
 */
export const ROUTES = {
  home: '/',
  work: '/work',
  about: '/about',
  contact: '/contact',
} as const;

export type AppRoutePath = (typeof ROUTES)[keyof typeof ROUTES];

export interface NavItem {
  readonly label: string;
  readonly to: AppRoutePath;
}

/**
 * Primary top-level navigation items shared by the site shell.
 */
export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Home', to: ROUTES.home },
  { label: 'Work', to: ROUTES.work },
  { label: 'About', to: ROUTES.about },
  { label: 'Contact', to: ROUTES.contact },
];

/**
 * Builds the canonical route path for an individual project detail page.
 */
export function getProjectPath(slug: string): string {
  const normalizedSlug = slug.trim().toLowerCase();

  if (!normalizedSlug) {
    return ROUTES.work;
  }

  return `${ROUTES.work}/${encodeURIComponent(normalizedSlug)}`;
}
