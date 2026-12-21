import {
  isValidProjectSlug,
  listNavigableProjects,
  normalizeProjectSlug,
} from '../content/projects';
import { PROJECTS } from '../content/projects.data';
import type { ProjectEntry } from '../content/types';
import { stepSlideIndex } from './workState';

export interface CaseStudyContext {
  readonly project: ProjectEntry;
  readonly caseIndex: number;
  readonly totalCases: number;
  readonly nextProject: ProjectEntry | null;
  readonly nextCaseIndex: number | null;
}

/**
 * Resolves a published case study together with its position in the catalog
 * and the wrapping next case study for hand-off navigation.
 */
export function getCaseStudyContext(
  slug: string,
  entries: readonly ProjectEntry[] = PROJECTS,
): CaseStudyContext | undefined {
  const normalized = normalizeProjectSlug(slug);

  if (!isValidProjectSlug(normalized)) {
    return undefined;
  }

  const published = listNavigableProjects(entries);
  const caseIndex = published.findIndex((entry) => normalizeProjectSlug(entry.slug) === normalized);

  if (caseIndex === -1) {
    return undefined;
  }

  const project = published[caseIndex];

  if (!project) {
    return undefined;
  }

  const totalCases = published.length;

  if (totalCases <= 1) {
    return {
      project,
      caseIndex,
      totalCases,
      nextProject: null,
      nextCaseIndex: null,
    };
  }

  const nextCaseIndex = stepSlideIndex(caseIndex, totalCases, 1);
  const nextProject = published[nextCaseIndex] ?? null;

  return {
    project,
    caseIndex,
    totalCases,
    nextProject,
    nextCaseIndex: nextProject ? nextCaseIndex : null,
  };
}

/**
 * Extracts an uppercase hostname label from an HTTPS URL, falling back to the link label for internal paths.
 */
export function formatExternalHostLabel(href: string, fallbackLabel: string): string {
  const trimmed = href.trim();

  if (trimmed.startsWith('https://')) {
    try {
      const parsed = new URL(trimmed);
      return parsed.hostname.replace(/^www\./i, '').toUpperCase();
    } catch {
      return fallbackLabel.toUpperCase();
    }
  }

  return fallbackLabel.toUpperCase();
}
