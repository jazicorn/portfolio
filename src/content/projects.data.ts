import { ARCHIVE_PREVIEW_PROJECTS } from './projects.archive.data';
import { FEATURED_PREVIEW_PROJECTS } from './projects.featured.data';
import type { ProjectEntry } from './types';

/**
 * Combined portfolio project catalog.
 * Exposes the published `jazicorn-dev` case study alongside 3 `coming-soon` Selected Works slots;
 * `ARCHIVE_PREVIEW_PROJECTS` remains empty until 5+ projects exist.
 */
export const PROJECTS: readonly ProjectEntry[] = [
  ...FEATURED_PREVIEW_PROJECTS,
  ...ARCHIVE_PREVIEW_PROJECTS,
];
