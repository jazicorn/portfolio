import { PROJECTS } from './projects.data';
import type { ProjectEntry, ProjectFigure, ProjectLink, ProjectValidationIssue } from './types';

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const MIN_PROJECT_YEAR = 2000;
const MAX_PROJECT_YEAR = 2100;
const SAFE_EXTERNAL_PROTOCOL = 'https:';
export const HOME_SELECTED_WORKS_LIMIT = 4;

/**
 * Normalizes a route slug for case-insensitive, whitespace-tolerant lookups.
 */
export function normalizeProjectSlug(slug: string): string {
  return slug.trim().toLowerCase();
}

/**
 * Checks whether a slug uses lowercase URL-safe kebab-case characters only.
 */
export function isValidProjectSlug(slug: string): boolean {
  return SLUG_PATTERN.test(slug);
}

/**
 * Validates that a project link uses either an internal root-relative path or HTTPS URL.
 */
export function isSafeProjectHref(href: string): boolean {
  const trimmed = href.trim();

  if (!trimmed) {
    return false;
  }

  if (trimmed.startsWith('/')) {
    return !trimmed.startsWith('//');
  }

  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === SAFE_EXTERNAL_PROTOCOL;
  } catch (error) {
    if (error instanceof TypeError) {
      return false;
    }
    throw error;
  }
}

/**
 * Returns true when a project has a live case study page (`/work/$slug`).
 */
export function isProjectNavigable(entry: ProjectEntry): boolean {
  return entry.status === 'published';
}

/**
 * Returns all visible projects (`published` and `coming-soon`) in deterministic display order.
 */
export function listProjects(entries: readonly ProjectEntry[] = PROJECTS): readonly ProjectEntry[] {
  return entries
    .filter((entry) => entry.status === 'published' || entry.status === 'coming-soon')
    .toSorted(compareProjects);
}

/**
 * Returns only published projects that resolve to live `/work/$slug` case study routes.
 */
export function listNavigableProjects(
  entries: readonly ProjectEntry[] = PROJECTS,
): readonly ProjectEntry[] {
  return entries.filter(isProjectNavigable).toSorted(compareProjects);
}

/**
 * Returns published projects flagged as featured in deterministic display order.
 */
export function getFeaturedProjects(
  entries: readonly ProjectEntry[] = PROJECTS,
): readonly ProjectEntry[] {
  return listProjects(entries).filter((entry) => entry.featured);
}

/**
 * Returns published non-featured archive projects in deterministic display order.
 */
export function getArchiveProjects(
  entries: readonly ProjectEntry[] = PROJECTS,
): readonly ProjectEntry[] {
  return listProjects(entries).filter((entry) => !entry.featured);
}

/**
 * Returns Archive rows for the Home page only when the visible project catalog exceeds
 * `HOME_SELECTED_WORKS_LIMIT` (4), keeping the section hidden until a 5th+ project exists.
 */
export function getHomeArchiveProjects(
  entries: readonly ProjectEntry[] = PROJECTS,
): readonly ProjectEntry[] {
  const visible = listProjects(entries);

  if (visible.length <= HOME_SELECTED_WORKS_LIMIT) {
    return [];
  }

  const nonFeatured = visible.filter((entry) => !entry.featured);
  return nonFeatured.length > 0 ? nonFeatured : visible.slice(HOME_SELECTED_WORKS_LIMIT);
}

/**
 * Finds a single published project by normalized slug, returning undefined when absent.
 */
export function findProjectBySlug(
  slug: string,
  entries: readonly ProjectEntry[] = PROJECTS,
): ProjectEntry | undefined {
  const normalized = normalizeProjectSlug(slug);

  if (!isValidProjectSlug(normalized)) {
    return undefined;
  }

  return entries.find(
    (entry) => entry.status === 'published' && normalizeProjectSlug(entry.slug) === normalized,
  );
}

/**
 * Collects unique, alphabetically sorted tags across all published projects.
 */
export function listProjectTags(entries: readonly ProjectEntry[] = PROJECTS): readonly string[] {
  const tagsByKey = new Map<string, string>();

  for (const entry of listProjects(entries)) {
    for (const rawTag of entry.tags) {
      const trimmed = rawTag.trim();
      const key = trimmed.toLowerCase();

      if (trimmed && !tagsByKey.has(key)) {
        tagsByKey.set(key, trimmed);
      }
    }
  }

  return Array.from(tagsByKey.values()).toSorted((left, right) => left.localeCompare(right, 'en'));
}

/**
 * Validates all entries in a project catalog and returns every invariant violation found.
 */
export function validateProjectCatalog(
  entries: readonly ProjectEntry[],
): readonly ProjectValidationIssue[] {
  const seenSlugs = new Set<string>();
  const issues: ProjectValidationIssue[] = [];

  for (let index = 0; index < entries.length; index += 1) {
    const entry = entries[index];

    if (!entry) {
      continue;
    }

    issues.push(...validateProjectEntry(entry, index, seenSlugs));
  }

  return issues;
}

function compareProjects(left: ProjectEntry, right: ProjectEntry): number {
  const leftHasOrder = left.sortOrder !== undefined;
  const rightHasOrder = right.sortOrder !== undefined;

  if (leftHasOrder && rightHasOrder && left.sortOrder !== right.sortOrder) {
    return left.sortOrder - right.sortOrder;
  }

  if (leftHasOrder !== rightHasOrder) {
    return leftHasOrder ? -1 : 1;
  }

  if (left.year !== right.year) {
    return right.year - left.year;
  }

  return left.title.localeCompare(right.title, 'en');
}

function validateProjectEntry(
  entry: ProjectEntry,
  index: number,
  seenSlugs: Set<string>,
): readonly ProjectValidationIssue[] {
  return [
    ...validateProjectSlug(entry.slug, index, seenSlugs),
    ...validateRequiredFields(entry, index),
    ...validateProjectYear(entry.year, index, entry.slug),
    ...validateProjectLinks(entry.links, index, entry.slug),
    ...validateProjectFigures(entry, index),
  ];
}

function validateProjectSlug(
  slug: string,
  index: number,
  seenSlugs: Set<string>,
): readonly ProjectValidationIssue[] {
  const normalizedSlug = normalizeProjectSlug(slug);

  if (!isValidProjectSlug(normalizedSlug)) {
    return [createIssue(index, slug, 'slug', 'Slug must be lowercase kebab-case (a-z, 0-9, -).')];
  }

  if (seenSlugs.has(normalizedSlug)) {
    return [createIssue(index, slug, 'slug', `Duplicate project slug "${normalizedSlug}".`)];
  }

  seenSlugs.add(normalizedSlug);
  return [];
}

function validateRequiredFields(
  entry: ProjectEntry,
  index: number,
): readonly ProjectValidationIssue[] {
  const issues: ProjectValidationIssue[] = [];

  if (!entry.title.trim()) {
    issues.push(createIssue(index, entry.slug, 'title', 'Title must not be empty.'));
  }

  if (!entry.summary.trim()) {
    issues.push(createIssue(index, entry.slug, 'summary', 'Summary must not be empty.'));
  }

  if (!entry.role.trim()) {
    issues.push(createIssue(index, entry.slug, 'role', 'Role must not be empty.'));
  }

  return issues;
}

function validateProjectYear(
  year: number,
  index: number,
  slug: string,
): readonly ProjectValidationIssue[] {
  if (Number.isInteger(year) && year >= MIN_PROJECT_YEAR && year <= MAX_PROJECT_YEAR) {
    return [];
  }

  return [
    createIssue(
      index,
      slug,
      'year',
      `Year must be an integer between ${MIN_PROJECT_YEAR} and ${MAX_PROJECT_YEAR}.`,
    ),
  ];
}

function validateProjectLinks(
  links: readonly ProjectLink[],
  index: number,
  slug: string,
): readonly ProjectValidationIssue[] {
  const issues: ProjectValidationIssue[] = [];

  for (let linkIndex = 0; linkIndex < links.length; linkIndex += 1) {
    const link = links[linkIndex];

    if (!link) {
      continue;
    }

    if (!link.label.trim()) {
      issues.push(
        createIssue(index, slug, `links[${linkIndex}].label`, 'Link label must not be empty.'),
      );
    }

    if (!isSafeProjectHref(link.href)) {
      issues.push(
        createIssue(
          index,
          slug,
          `links[${linkIndex}].href`,
          'Link href must be an https:// URL or root-relative path.',
        ),
      );
    }
  }

  return issues;
}

function validateProjectFigures(
  entry: ProjectEntry,
  index: number,
): readonly ProjectValidationIssue[] {
  const issues: ProjectValidationIssue[] = [];

  if (entry.heroMedia) {
    issues.push(...validateFigureSrc(entry.heroMedia, index, entry.slug, 'heroMedia.src'));
  }

  if (entry.gallery) {
    for (let figureIndex = 0; figureIndex < entry.gallery.length; figureIndex += 1) {
      const figure = entry.gallery[figureIndex];

      if (figure) {
        issues.push(...validateFigureSrc(figure, index, entry.slug, `gallery[${figureIndex}].src`));
      }
    }
  }

  return issues;
}

function validateFigureSrc(
  figure: ProjectFigure,
  index: number,
  slug: string,
  field: string,
): readonly ProjectValidationIssue[] {
  if (figure.src === undefined) {
    return [];
  }

  if (isSafeProjectHref(figure.src)) {
    return [];
  }

  return [
    createIssue(index, slug, field, 'Figure src must be an https:// URL or root-relative path.'),
  ];
}

function createIssue(
  index: number,
  slug: string,
  field: string,
  message: string,
): ProjectValidationIssue {
  return { index, slug, field, message };
}
