import { createFileRoute } from '@tanstack/react-router';
import { HomeAboutTeaser } from '../components/home/HomeAboutTeaser';
import { HomeArchive } from '../components/home/HomeArchive';
import { HomeContactCta } from '../components/home/HomeContactCta';
import { HomeHero } from '../components/home/HomeHero';
import { HomeManifesto } from '../components/home/HomeManifesto';
import { HomeSelectedWorks } from '../components/home/HomeSelectedWorks';
import { ROUTES } from '../config/site';
import { getFeaturedProjects, getHomeArchiveProjects } from '../content/projects';
import { buildPageHead } from '../lib/seo';

export const Route = createFileRoute('/')({
  loader: () => ({
    featuredProjects: getFeaturedProjects(),
    archiveProjects: getHomeArchiveProjects(),
  }),
  head: () => {
    const head = buildPageHead({ pathname: ROUTES.home });

    return {
      meta: [...head.meta],
      links: [...head.links],
    };
  },
  component: HomePage,
});

function HomePage() {
  const { featuredProjects, archiveProjects } = Route.useLoaderData();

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
