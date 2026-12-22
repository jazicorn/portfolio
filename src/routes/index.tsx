import { createFileRoute } from '@tanstack/react-router';
import { HomeAboutTeaser } from '../components/home/HomeAboutTeaser';
import { HomeArchive } from '../components/home/HomeArchive';
import { HomeContactCta } from '../components/home/HomeContactCta';
import { HomeHero } from '../components/home/HomeHero';
import { HomeManifesto } from '../components/home/HomeManifesto';
import { HomeSelectedWorks } from '../components/home/HomeSelectedWorks';
import { getFeaturedProjects, getHomeArchiveProjects } from '../content/projects';
import { createStaticPageHead } from '../lib/seo';
import { useRouteMotion } from '../motion/useRouteMotion';

export const Route = createFileRoute('/')({
  loader: () => ({
    featuredProjects: getFeaturedProjects(),
    archiveProjects: getHomeArchiveProjects(),
  }),
  // The home title is the complete brand title; a domain suffix would push it past result limits.
  head: createStaticPageHead('home', undefined, { appendSiteTitle: false }),
  component: HomePage,
});

function HomePage() {
  const { featuredProjects, archiveProjects } = Route.useLoaderData();
  useRouteMotion();

  return (
    <>
      <HomeHero />
      <HomeManifesto />
      <HomeSelectedWorks projects={featuredProjects} />
      <HomeAboutTeaser />
      {archiveProjects.length > 0 ? <HomeArchive projects={archiveProjects} /> : null}
      <HomeContactCta />
    </>
  );
}
