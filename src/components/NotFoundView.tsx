import { Link } from '@tanstack/react-router';
import { ROUTES, SITE_ASSETS, SITE_META } from '../config/site';
import styles from './NotFoundView.module.css';

/**
 * Custom 404 fallback rendered for unmatched routes, framed inside the
 * Figma Gallery Mat Cutout system with recovery links to Home and Work.
 */
export function NotFoundView() {
  return (
    <section aria-labelledby="not-found-heading" className={styles.wrapper}>
      <div className={styles.matOuter}>
        <div className={styles.matCard}>
          <div aria-hidden="true" className={styles.swatchBar}>
            <span className={styles.swatchSakura} />
            <span className={styles.swatchButter} />
            <span className={styles.swatchSky} />
            <span className={styles.swatchLilac} />
          </div>

          <span aria-hidden="true" className={styles.bracketTl} />
          <span aria-hidden="true" className={styles.bracketTr} />
          <span aria-hidden="true" className={styles.bracketBl} />
          <span aria-hidden="true" className={styles.bracketBr} />

          <div aria-hidden="true" className={styles.crosshairRow}>
            <span className={styles.crosshair} />
            <span className={styles.crosshair} />
          </div>

          <div className={styles.content}>
            <p className={styles.eyebrow}>
              <img alt="" height={13} src={SITE_ASSETS.accentAstroidStar} width={13} />
              <span>ERROR 404 // ROUTE NOT FOUND</span>
            </p>

            <div className={styles.mascotStage}>
              <img
                alt=""
                className={styles.cornerTl}
                height={14}
                src={SITE_ASSETS.accentCornerTl}
                width={14}
              />
              <img
                alt=""
                className={styles.cornerTr}
                height={14}
                src={SITE_ASSETS.accentCornerTr}
                width={14}
              />
              <img
                alt=""
                className={styles.cornerBl}
                height={14}
                src={SITE_ASSETS.accentCornerBl}
                width={14}
              />
              <img
                alt=""
                className={styles.cornerBr}
                height={14}
                src={SITE_ASSETS.accentCornerBr}
                width={14}
              />
              <img
                alt="Jazicorn Option B vinyl mascot seated with a laptop"
                className={styles.mascotImage}
                decoding="async"
                height={200}
                src={SITE_ASSETS.mascotSeatedCoding}
                width={200}
              />
            </div>

            <div className={styles.copyBlock}>
              <h1 className={styles.heading} id="not-found-heading">
                <span>Signal </span>
                <span className={styles.serifAccent}>lost.</span>
              </h1>
              <p className={styles.description}>
                The page you requested does not exist or may have moved. Head back home or browse
                selected work.
              </p>
            </div>

            <div className={styles.actions}>
              <Link className={styles.primaryAction} to={ROUTES.home}>
                ← RETURN HOME
              </Link>
              <Link className={styles.secondaryAction} to={ROUTES.work}>
                VIEW WORK INDEX ↗
              </Link>
            </div>
          </div>

          <div aria-hidden="true" className={styles.crosshairRow}>
            <span className={styles.crosshair} />
            <span className={styles.crosshair} />
          </div>
        </div>
      </div>

      <div className={styles.statusBar}>
        <div className={styles.statusInner}>
          <p className={styles.statusMuted}>STATUS // 404</p>
          <p className={styles.statusActive}>
            <span aria-hidden="true" className={styles.signalDot} />
            <span>ROUTE UNMATCHED</span>
          </p>
          <p className={styles.statusMuted}>{`${SITE_META.title.toUpperCase()}  /  404`}</p>
        </div>
      </div>
    </section>
  );
}
