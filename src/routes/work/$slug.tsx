import { Link, createFileRoute, notFound } from '@tanstack/react-router';
import { ROUTES, getProjectPath } from '../../config/site';
import { findProjectBySlug } from '../../content/projects';
import type { ProjectLink } from '../../content/types';
import { buildPageHead } from '../../lib/seo';
import styles from './$slug.module.css';

export const Route = createFileRoute('/work/$slug')({
  loader: ({ params }) => {
    const project = findProjectBySlug(params.slug);

    if (!project) {
      throw notFound();
    }

    return { project };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      const fallback = buildPageHead();

      return {
        meta: [...fallback.meta],
        links: [...fallback.links],
      };
    }

    const { project } = loaderData;
    const head = buildPageHead({
      title: project.title,
      description: project.summary,
      pathname: getProjectPath(project.slug),
    });

    return {
      meta: [...head.meta],
      links: [...head.links],
    };
  },
  component: ProjectDetailPage,
});

function ProjectDetailPage() {
  const { project } = Route.useLoaderData();

  return (
    <article aria-labelledby="project-heading" className={styles.article}>
      <nav aria-label="Breadcrumb">
        <Link className={styles.backLink} to={ROUTES.work}>
          All work
        </Link>
      </nav>

      <header className={styles.header}>
        <p className={styles.meta}>
          <span>{project.year}</span>
          <span>{project.role}</span>
        </p>
        <h1 className={styles.heading} id="project-heading">
          {project.title}
        </h1>
        <p className={styles.summary}>{project.summary}</p>
      </header>

      {project.links.length > 0 ? (
        <ul aria-label="Project links" className={styles.linkList}>
          {project.links.map((link) => (
            <li key={`${link.kind}-${link.href}`}>
              <ProjectLinkAnchor link={link} />
            </li>
          ))}
        </ul>
      ) : null}

      {project.sections.map((section) => (
        <section className={styles.bodySection} key={section.heading}>
          <h2 className={styles.sectionHeading}>{section.heading}</h2>
          {section.paragraphs.map((paragraph) => (
            <p className={styles.paragraph} key={paragraph}>
              {paragraph}
            </p>
          ))}
        </section>
      ))}
    </article>
  );
}

interface ProjectLinkAnchorProps {
  readonly link: ProjectLink;
}

function ProjectLinkAnchor({ link }: ProjectLinkAnchorProps) {
  const isExternal = link.href.startsWith('https://');

  if (isExternal) {
    return (
      <a className={styles.resourceLink} href={link.href} rel="noopener noreferrer" target="_blank">
        {link.label}
      </a>
    );
  }

  return (
    <a className={styles.resourceLink} href={link.href}>
      {link.label}
    </a>
  );
}
