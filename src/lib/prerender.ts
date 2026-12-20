import { ROUTES, getProjectPath } from '../config/site';
import { listNavigableProjects } from '../content/projects';
import { PROJECTS } from '../content/projects.data';
import type { ProjectEntry } from '../content/types';

const NON_HTML_ASSET_EXTENSIONS = new Set([
  '.pdf',
  '.png',
  '.jpg',
  '.jpeg',
  '.webp',
  '.svg',
  '.ico',
  '.mp4',
  '.webm',
  '.xml',
  '.txt',
  '.json',
  '.glb',
  '.zip',
  '.woff2',
]);

export interface PrerenderPage {
  path: string;
}

/**
 * Builds the deduplicated list of static and published project paths for prerendering and sitemap generation.
 */
export function getPrerenderPages(entries: readonly ProjectEntry[] = PROJECTS): PrerenderPage[] {
  const uniquePaths = new Set<string>(Object.values(ROUTES));

  for (const project of listNavigableProjects(entries)) {
    uniquePaths.add(getProjectPath(project.slug));
  }

  return Array.from(uniquePaths, (path) => ({ path }));
}

/**
 * Excludes static non-HTML downloads and media assets (such as `.pdf` resumes or `.mp4` videos)
 * from TanStack Start's HTML prerender link crawler.
 */
export function shouldPrerenderPath(rawPath: string): boolean {
  const pathname = rawPath.split(/[?#]/)[0]?.trim().toLowerCase() ?? '';

  if (!pathname) {
    return false;
  }

  const lastSegment = pathname.slice(pathname.lastIndexOf('/') + 1);
  const dotIndex = lastSegment.lastIndexOf('.');

  if (dotIndex <= 0) {
    return true;
  }

  const extension = lastSegment.slice(dotIndex);
  return !NON_HTML_ASSET_EXTENSIONS.has(extension);
}
