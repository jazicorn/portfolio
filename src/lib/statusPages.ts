import { ROUTES, SITE_ASSETS, SITE_CONTACT, SOCIAL_LINKS, type AppRoutePath } from '../config/site';

export type HttpStatusCode = 403 | 404 | 500 | 503;

export type StatusTheme = 'light' | 'dark' | 'sakura' | 'sky';

export type StatusAction =
  | {
      readonly kind: 'route';
      readonly label: string;
      readonly to: AppRoutePath;
    }
  | {
      readonly kind: 'retry';
      readonly label: string;
    }
  | {
      readonly kind: 'external';
      readonly label: string;
      readonly href: string;
    }
  | {
      readonly kind: 'mailto';
      readonly label: string;
      readonly email: string;
    };

export interface StatusMascotMedia {
  readonly videoSrc: string;
  readonly posterSrc: string;
  readonly alt: string;
  readonly stageLabel: string;
}

export interface StatusPageConfig {
  readonly code: HttpStatusCode;
  readonly theme: StatusTheme;
  readonly eyebrow: string;
  readonly headingLead: string;
  readonly headingAccent: string;
  readonly description: string;
  readonly statusSignal: string;
  readonly mascot: StatusMascotMedia;
  readonly primaryAction: StatusAction;
  readonly secondaryAction: StatusAction;
}

const SUPPORTED_STATUS_CODES: ReadonlySet<number> = new Set<HttpStatusCode>([403, 404, 500, 503]);

const GITHUB_URL =
  SOCIAL_LINKS.find((link) => link.label === 'GitHub')?.href ?? 'https://github.com/jazicorn';

/**
 * Presentation specs for all custom Figma HTTP status pages (404, 500, 403, 503).
 */
export const STATUS_PAGES: Readonly<Record<HttpStatusCode, StatusPageConfig>> = {
  404: {
    code: 404,
    theme: 'light',
    eyebrow: 'ERROR 404  //  ROUTE NOT FOUND',
    headingLead: 'Signal ',
    headingAccent: 'lost.',
    description:
      'The page you requested does not exist or may have moved. Head back home or browse selected work.',
    statusSignal: 'ROUTE UNMATCHED',
    mascot: {
      videoSrc: SITE_ASSETS.mascotSeatedCodingVideo,
      posterSrc: SITE_ASSETS.mascotSeatedCoding,
      alt: 'Jazicorn Option B vinyl mascot seated with a laptop',
      stageLabel: 'Animated Jazicorn mascot seated with a laptop',
    },
    primaryAction: { kind: 'route', label: '← RETURN HOME', to: ROUTES.home },
    secondaryAction: { kind: 'route', label: 'VIEW WORK INDEX ↗', to: ROUTES.work },
  },
  500: {
    code: 500,
    theme: 'dark',
    eyebrow: 'ERROR 500  //  UNEXPECTED SERVER EXCEPTION',
    headingLead: 'System ',
    headingAccent: 'fault.',
    description:
      'Something failed on the edge runtime while fulfilling this request. Try reloading or reach out directly if it persists.',
    statusSignal: 'WORKER EXCEPTION',
    mascot: {
      videoSrc: SITE_ASSETS.mascotSeatedCodingVideo,
      posterSrc: SITE_ASSETS.mascotSeatedCoding,
      alt: 'Jazicorn Option B vinyl mascot seated with a laptop',
      stageLabel: 'Animated Jazicorn mascot seated with a laptop',
    },
    primaryAction: { kind: 'retry', label: '↻ RETRY REQUEST' },
    secondaryAction: { kind: 'route', label: 'CONTACT DIRECT ↗', to: ROUTES.contact },
  },
  403: {
    code: 403,
    theme: 'sakura',
    eyebrow: 'ERROR 403  //  PERMISSION REQUIRED',
    headingLead: 'Access ',
    headingAccent: 'restricted.',
    description:
      'This resource is private or requires authorization. Return to the public portfolio or send a direct message for access.',
    statusSignal: 'ACCESS DENIED',
    mascot: {
      videoSrc: SITE_ASSETS.mascotHandsInPocketsVideo,
      posterSrc: SITE_ASSETS.mascotHandsInPockets,
      alt: 'Jazicorn Option B vinyl mascot standing with hands in pockets',
      stageLabel: 'Animated Jazicorn mascot standing with hands in pockets',
    },
    primaryAction: { kind: 'route', label: '← RETURN HOME', to: ROUTES.home },
    secondaryAction: { kind: 'route', label: 'CONTACT DIRECT ↗', to: ROUTES.contact },
  },
  503: {
    code: 503,
    theme: 'sky',
    eyebrow: 'STATUS 503  //  SCHEDULED MAINTENANCE',
    headingLead: 'Tuning ',
    headingAccent: 'systems.',
    description:
      'jazicorn.dev is briefly offline while new builds and edge updates roll out. Check back shortly or follow along on GitHub.',
    statusSignal: 'DEPLOY IN PROGRESS',
    mascot: {
      videoSrc: SITE_ASSETS.mascotChromeHeadphonesVideo,
      posterSrc: SITE_ASSETS.mascotChromeHeadphones,
      alt: 'Jazicorn Option B vinyl mascot wearing chrome headphones',
      stageLabel: 'Animated Jazicorn mascot putting on chrome headphones',
    },
    primaryAction: { kind: 'external', label: 'CHECK GITHUB ↗', href: GITHUB_URL },
    secondaryAction: { kind: 'mailto', label: 'EMAIL DIRECT ↗', email: SITE_CONTACT.email },
  },
};

/**
 * Returns the typed status page specification for a supported HTTP status code.
 */
export function getStatusPageConfig(code: HttpStatusCode): StatusPageConfig {
  return STATUS_PAGES[code];
}

/**
 * Resolves an unknown thrown error or HTTP Response into a supported status page code,
 * defaulting to 500 when no recognized status is present.
 */
export function resolveHttpStatusCode(error: unknown): HttpStatusCode {
  const extracted = extractNumericStatus(error);

  if (extracted !== null && isSupportedHttpStatusCode(extracted)) {
    return extracted;
  }

  return 500;
}

function isSupportedHttpStatusCode(value: number): value is HttpStatusCode {
  return SUPPORTED_STATUS_CODES.has(value);
}

function extractNumericStatus(error: unknown): number | null {
  if (typeof Response !== 'undefined' && error instanceof Response) {
    return error.status;
  }

  if (typeof error !== 'object' || error === null) {
    return null;
  }

  const record = error as Record<string, unknown>;

  if (typeof record.status === 'number' && Number.isInteger(record.status)) {
    return record.status;
  }

  if (typeof record.statusCode === 'number' && Number.isInteger(record.statusCode)) {
    return record.statusCode;
  }

  return null;
}
