/**
 * Publication lifecycle status for portfolio project entries.
 */
export type ProjectStatus = 'published' | 'draft';

/**
 * Semantic classification for links associated with a portfolio project.
 */
export type ProjectLinkKind = 'live' | 'repository' | 'case-study';

/**
 * External or internal reference link attached to a portfolio project.
 */
export interface ProjectLink {
  readonly label: string;
  readonly href: string;
  readonly kind: ProjectLinkKind;
}

/**
 * Structured narrative block for project case studies.
 * Kept separate from metadata so MDX bodies can plug into the same route boundary later.
 */
export interface ProjectSection {
  readonly heading: string;
  readonly paragraphs: readonly string[];
}

/**
 * Domain model representing a single portfolio project entry.
 */
export interface ProjectEntry {
  readonly slug: string;
  readonly title: string;
  readonly summary: string;
  readonly year: number;
  readonly role: string;
  readonly status: ProjectStatus;
  readonly featured: boolean;
  readonly sortOrder?: number;
  readonly tags: readonly string[];
  readonly links: readonly ProjectLink[];
  readonly sections: readonly ProjectSection[];
}

/**
 * Validation issue reported for an invalid portfolio project entry.
 */
export interface ProjectValidationIssue {
  readonly index: number;
  readonly slug: string;
  readonly field: string;
  readonly message: string;
}
