import { createFileRoute } from '@tanstack/react-router';
import { ProjectList } from '../../components/ProjectList';
import { ROUTES } from '../../config/site';
import { listProjects } from '../../content/projects';
import { buildPageHead } from '../../lib/seo';
import styles from './index.module.css';

export const Route = createFileRoute('/work/')({
  loader: () => ({
    projects: listProjects(),
  }),
  head: () => {
    const head = buildPageHead({
      title: 'Work',
      description: 'Selected software engineering projects and case studies by Jasmine Anderson.',
      pathname: ROUTES.work,
    });

    return {
      meta: [...head.meta],
      links: [...head.links],
    };
  },
  component: WorkIndexPage,
});

function WorkIndexPage() {
  const { projects } = Route.useLoaderData();

  return (
    <section aria-labelledby="work-heading" className={styles.section}>
      <header className={styles.header}>
        <h1 className={styles.heading} id="work-heading">
          Work
        </h1>
        <p className={styles.summary}>
          Selected engineering projects, systems architecture notes, and interactive work.
        </p>
      </header>

      <ProjectList
        emptyMessage="No published case studies yet. Entries will appear here as they are added."
        headingLevel="h2"
        projects={projects}
      />
    </section>
  );
}
