import { ROUTES, getProjectPath } from '../config/site';
import {
  isValidProjectSlug,
  listNavigableProjects,
  normalizeProjectSlug,
} from '../content/projects';
import { PROJECTS } from '../content/projects.data';
import type { ProjectEntry } from '../content/types';

export interface PrerenderPage {
  path: string;
}

/**
 * Builds the deduplicated list of static and published project paths for prerendering and sitemap generation.
 */
export function getPrerenderPages(entries: readonly ProjectEntry[] = PROJECTS): PrerenderPage[] {
  const uniquePaths = new Set<string>(Object.values(ROUTES));

  for (const project of listNavigableProjects(entries)) {
    if (!isValidProjectSlug(normalizeProjectSlug(project.slug))) continue;
    uniquePaths.add(getProjectPath(project.slug));
  }

  return Array.from(uniquePaths, (path) => ({ path }));
}
