import { ARCHIVE_PREVIEW_PROJECTS } from './projects.archive.data';
import { FEATURED_PREVIEW_PROJECTS } from './projects.featured.data';
import type { ProjectEntry } from './types';

/**
 * Combined portfolio project catalog.
 * Currently populated with temporary Figma visual preview entries (`4` featured + `4` archive)
 * for local layout review; replace with verified case studies prior to production launch.
 */
export const PROJECTS: readonly ProjectEntry[] = [
  ...FEATURED_PREVIEW_PROJECTS,
  ...ARCHIVE_PREVIEW_PROJECTS,
];
