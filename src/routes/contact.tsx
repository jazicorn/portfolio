import { createFileRoute } from '@tanstack/react-router';
import { ROUTES } from '../config/site';
import { buildPageHead } from '../lib/seo';
import styles from './contact.module.css';

export const Route = createFileRoute('/contact')({
  head: () => {
    const head = buildPageHead({
      title: 'Contact',
      description: 'Ways to get in touch with Jasmine Anderson (Jazicorn).',
      pathname: ROUTES.contact,
    });

    return {
      meta: [...head.meta],
      links: [...head.links],
    };
  },
  component: ContactPage,
});

function ContactPage() {
  return (
    <section aria-labelledby="contact-heading" className={styles.section}>
      <h1 className={styles.heading} id="contact-heading">
        Contact
      </h1>
      <p className={styles.body}>
        Direct contact channels and links will be published here once finalized.
      </p>
    </section>
  );
}
