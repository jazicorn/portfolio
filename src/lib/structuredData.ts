import {
  getProjectPath,
  PAGE_TITLES,
  ROUTES,
  SITE_META,
  SITE_PREVIEW,
  SOCIAL_LINKS,
} from '../config/site';
import type { ProjectEntry } from '../content/types';
import { buildAbsoluteAssetUrl, buildCanonicalUrl } from './seo';

const SCHEMA_CONTEXT = 'https://schema.org';
const ROOT_URL = buildCanonicalUrl(ROUTES.home);
const WEBSITE_ID = `${ROOT_URL}#website`;
const PERSON_ID = `${ROOT_URL}#person`;
const PERSON_ALTERNATE_NAME = 'Jazicorn';
const HTML_TAG_OPEN_PATTERN = /</g;
const HTML_TAG_OPEN_ESCAPE = '\\u003c';

/** Stable IDs let route-specific graphs refer to the same site and author. */
export function buildSiteStructuredData() {
  return {
    '@context': SCHEMA_CONTEXT,
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: ROOT_URL,
        name: SITE_META.title,
        description: SITE_META.description,
        inLanguage: SITE_META.lang,
        image: buildAbsoluteAssetUrl(SITE_PREVIEW.src),
        author: { '@id': PERSON_ID },
      },
      {
        '@type': 'Person',
        '@id': PERSON_ID,
        name: SITE_META.author,
        alternateName: PERSON_ALTERNATE_NAME,
        jobTitle: SITE_META.jobTitle,
        url: ROOT_URL,
        sameAs: SOCIAL_LINKS.map((link) => link.href),
      },
    ],
  } as const;
}

/** Describes the published article and its navigation path using canonical URLs. */
export function buildCaseStudyStructuredData(project: ProjectEntry) {
  const url = buildCanonicalUrl(getProjectPath(project.slug));
  return {
    '@context': SCHEMA_CONTEXT,
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        url,
        headline: project.title,
        description: project.summary,
        image: buildAbsoluteAssetUrl(project.heroMedia?.src ?? SITE_PREVIEW.src),
        inLanguage: SITE_META.lang,
        author: { '@id': PERSON_ID },
        isPartOf: { '@id': WEBSITE_ID },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: SITE_META.title, item: ROOT_URL },
          {
            '@type': 'ListItem',
            position: 2,
            name: PAGE_TITLES.work,
            item: buildCanonicalUrl(ROUTES.work),
          },
          { '@type': 'ListItem', position: 3, name: project.title, item: url },
        ],
      },
    ],
  } as const;
}

/** Escape `<` so project copy cannot terminate an inline JSON-LD script. */
export function serializeJsonLd(payload: unknown): string {
  return JSON.stringify(payload).replace(HTML_TAG_OPEN_PATTERN, HTML_TAG_OPEN_ESCAPE);
}

/** Build a non-executable TanStack head script for either portfolio graph. */
export function buildStructuredDataScript(
  graph: ReturnType<typeof buildSiteStructuredData | typeof buildCaseStudyStructuredData>,
) {
  return { type: 'application/ld+json', children: serializeJsonLd(graph) } as const;
}
