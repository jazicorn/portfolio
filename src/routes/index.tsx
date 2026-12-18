import { createFileRoute } from '@tanstack/react-router';
import { ROUTES, SITE_META } from '../config/site';
import { buildPageHead } from '../lib/seo';
import styles from './index.module.css';

export const Route = createFileRoute('/')({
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
  return (
    <main className={styles.main}>
      <h1 className={styles.heading}>{SITE_META.title}</h1>
      <p className={styles.summary}>{SITE_META.description}</p>
    </main>
  );
}
