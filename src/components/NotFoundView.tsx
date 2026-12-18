import { Link } from '@tanstack/react-router';
import { ROUTES } from '../config/site';
import styles from './NotFoundView.module.css';

/**
 * Custom 404 fallback rendered for unmatched routes.
 */
export function NotFoundView() {
  return (
    <section aria-labelledby="not-found-heading" className={styles.container}>
      <p className={styles.status}>404</p>
      <h1 className={styles.heading} id="not-found-heading">
        Page not found
      </h1>
      <p className={styles.description}>The page you requested does not exist on this site.</p>
      <Link className={styles.link} to={ROUTES.home}>
        Return home
      </Link>
    </section>
  );
}
