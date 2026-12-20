/**
 * Publication lifecycle status for portfolio project entries.
 */
export type ProjectStatus = 'published' | 'coming-soon' | 'draft';

/**
 * Semantic classification for links associated with a portfolio project.
 */
export type ProjectLinkKind = 'live' | 'repository' | 'case-study';

/**
 * Visual surface tone for framed case study figure plates.
 */
export type ProjectFigureTone = 'light' | 'dark';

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
  readonly eyebrow?: string;
  readonly heading: string;
  readonly accentWord?: string;
  readonly paragraphs: readonly string[];
}

/**
 * Framed visual plate metadata for hero and secondary case study figures.
 */
export interface ProjectFigure {
  readonly id: string;
  readonly label: string;
  readonly caption: string;
  readonly tone: ProjectFigureTone;
  readonly src?: string;
  readonly alt?: string;
  readonly width?: number;
  readonly height?: number;
}

/**
 * Single sequential stage inside a project's technical architecture breakdown.
 */
export interface ProjectArchitectureStage {
  readonly label: string;
  readonly title: string;
  readonly description: string;
}

/**
 * Concise engineering takeaway supporting the architecture pipeline.
 */
export interface ProjectArchitectureHighlight {
  readonly title: string;
  readonly description: string;
}

/**
 * Structured technical architecture band data for a case study.
 */
export interface ProjectArchitecture {
  readonly subtitle?: string;
  readonly stages: readonly ProjectArchitectureStage[];
  readonly highlights: readonly ProjectArchitectureHighlight[];
}

/**
 * Verified engineering outcome row rendered in a case study's outcomes ledger.
 */
export interface ProjectOutcome {
  readonly category: string;
  readonly title: string;
  readonly detail: string;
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
  readonly discipline?: string;
  readonly status: ProjectStatus;
  readonly featured: boolean;
  readonly sortOrder?: number;
  readonly tags: readonly string[];
  readonly links: readonly ProjectLink[];
  readonly sections: readonly ProjectSection[];
  readonly heroMedia?: ProjectFigure;
  readonly architecture?: ProjectArchitecture;
  readonly gallery?: readonly ProjectFigure[];
  readonly outcomes?: readonly ProjectOutcome[];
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
