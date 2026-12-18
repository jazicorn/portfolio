import { createFileRoute } from '@tanstack/react-router';
import { ROUTES } from '../config/site';
import { buildPageHead } from '../lib/seo';
import styles from './about.module.css';

export const Route = createFileRoute('/about')({
  head: () => {
    const head = buildPageHead({
      title: 'About',
      description: 'Background and engineering focus of Jasmine Anderson (Jazicorn).',
      pathname: ROUTES.about,
    });

    return {
      meta: [...head.meta],
      links: [...head.links],
    };
  },
  component: AboutPage,
});

function AboutPage() {
  return (
    <article aria-labelledby="about-heading" className={styles.article}>
      <h1 className={styles.heading} id="about-heading">
        About
      </h1>
      <p className={styles.body}>
        Personal developer portfolio of Jasmine Anderson (Jazicorn). Background, experience, and
        technical notes are being finalized alongside the visual system.
      </p>
    </article>
  );
}
