import { describe, expect, it } from 'vite-plus/test';
import { getProjectPath, ROUTES, SITE_ASSETS, SITE_META, SOCIAL_LINKS } from '../config/site';
import { listNavigableProjects } from '../content/projects';
import {
  buildCaseStudyStructuredData,
  buildProfilePageStructuredData,
  buildSiteStructuredData,
  buildStructuredDataScript,
  serializeJsonLd,
} from './structuredData';

describe('portfolio structured data', () => {
  it('links the website to its author and identifies the preview as site artwork', () => {
    const graph = buildSiteStructuredData();
    const [website, person] = graph['@graph'];

    expect(graph['@context']).toBe('https://schema.org');
    expect(website).toEqual({
      '@type': 'WebSite',
      '@id': `${SITE_META.origin}/#website`,
      url: `${SITE_META.origin}/`,
      name: SITE_META.title,
      alternateName: [SITE_META.alias],
      description: SITE_META.description,
      inLanguage: SITE_META.lang,
      image: `${SITE_META.origin}${SITE_ASSETS.ogImage}`,
      author: { '@id': person['@id'] },
    });
    expect(person).toEqual({
      '@type': 'Person',
      '@id': `${SITE_META.origin}/#person`,
      name: SITE_META.author,
      alternateName: [SITE_META.alias],
      jobTitle: SITE_META.jobTitle,
      url: `${SITE_META.origin}/`,
      sameAs: SOCIAL_LINKS.map((link) => link.href),
    });
  });

  it('describes the Info route as the profile page for the site author', () => {
    const [website, person] = buildSiteStructuredData()['@graph'];
    const [profilePage] = buildProfilePageStructuredData()['@graph'];

    expect(profilePage).toMatchObject({
      '@type': 'ProfilePage',
      url: `${SITE_META.origin}${ROUTES.about}`,
      mainEntity: { '@id': person['@id'] },
      isPartOf: { '@id': website['@id'] },
    });
  });

  it.each(listNavigableProjects())(
    'connects $slug to the site graph and canonical breadcrumb trail',
    (project) => {
      const [website, person] = buildSiteStructuredData()['@graph'];
      const [article, breadcrumbs] = buildCaseStudyStructuredData(project)['@graph'];
      const url = `${SITE_META.origin}${getProjectPath(project.slug)}`;

      expect(article).toMatchObject({
        '@type': 'Article',
        author: { '@id': person['@id'] },
        isPartOf: { '@id': website['@id'] },
        headline: project.title,
        description: project.summary,
        url,
      });
      expect(breadcrumbs.itemListElement).toMatchObject([
        { position: 1, item: website.url },
        { position: 2, item: `${SITE_META.origin}${ROUTES.work}` },
        { position: 3, item: url, name: project.title },
      ]);
    },
  );

  it('escapes closing script sequences and builds a valid head script entry', () => {
    const escaped = serializeJsonLd({ note: '</script><script>alert(1)</script>' });
    const script = buildStructuredDataScript(buildSiteStructuredData());

    expect(escaped).not.toContain('<');
    expect(JSON.parse(escaped)).toEqual({ note: '</script><script>alert(1)</script>' });
    expect(script.type).toBe('application/ld+json');
    expect(JSON.parse(script.children)).toEqual(buildSiteStructuredData());
  });
});
