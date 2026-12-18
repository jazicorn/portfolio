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
} as const;
