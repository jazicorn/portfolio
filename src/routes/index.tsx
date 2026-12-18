import { Link, createFileRoute } from '@tanstack/react-router';
import { ProjectList } from '../components/ProjectList';
import { ROUTES, SITE_META } from '../config/site';
import { getFeaturedProjects } from '../content/projects';
import { buildPageHead } from '../lib/seo';
import styles from './index.module.css';

export const Route = createFileRoute('/')({
  loader: () => ({
    featuredProjects: getFeaturedProjects(),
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
  const { featuredProjects } = Route.useLoaderData();

  return (
    <div className={styles.page}>
      <section aria-labelledby="home-heading" className={styles.intro}>
        <h1 className={styles.heading} id="home-heading">
          {SITE_META.title}
        </h1>
        <p className={styles.summary}>{SITE_META.description}</p>
      </section>

      <section aria-labelledby="featured-work-heading" className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.subheading} id="featured-work-heading">
            Featured work
          </h2>
          <Link className={styles.archiveLink} to={ROUTES.work}>
            View all work
          </Link>
        </div>
        <ProjectList
          emptyMessage="Selected case studies will be published here soon."
          headingLevel="h3"
          projects={featuredProjects}
        />
      </section>
    </div>
  );
}
