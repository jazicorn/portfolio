import { Link } from '@tanstack/react-router';
import { MASCOT_CLIPS } from '../../config/mascotClips';
import { ROUTES, SITE_CONTACT } from '../../config/site';
import { PROFILE_DETAILS } from '../../content/profile.data';
import { MascotClipStage } from '../motion/MascotClipStage';
import styles from './HomeAboutTeaser.module.css';

/**
 * Editorial About Teaser matching Figma 04 — About Teaser with mascot swatch accent,
 * large statement headline, seated coding mascot, and truthful telemetry strip.
 */
export function HomeAboutTeaser() {
  return (
    <section aria-labelledby="about-teaser-heading" className={styles.section}>
      <div className={styles.layout} data-motion="reveal">
        <div className={styles.content}>
          <div aria-hidden="true" className={styles.swatchBar}>
            <span className={styles.swatchSakura} />
            <span className={styles.swatchButter} />
            <span className={styles.swatchSky} />
            <span className={styles.swatchLilac} />
          </div>

          <h2 className={styles.statement} id="about-teaser-heading">
            Meticulously engineered web systems &amp; tactile digital craft.
          </h2>

          <div className={styles.bioRow}>
            <p className={styles.bio}>
              I build developer tools, backend APIs, and resilient web platforms to solve problems
              I’ve run into myself—treating accessibility, testing, and speed as core engineering
              requirements.
            </p>
            <Link className={styles.ctaButton} to={ROUTES.about}>
              <span>READ FULL INFO</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <ul className={styles.telemetryStrip}>
            {PROFILE_DETAILS.currently ? (
              <li>{`CURRENTLY — ${PROFILE_DETAILS.currently}`}</li>
            ) : (
              <li>{`LOCATION — ${SITE_CONTACT.location}`}</li>
            )}
            {PROFILE_DETAILS.nowPlaying ? (
              <li>{`NOW PLAYING — ${PROFILE_DETAILS.nowPlaying}`}</li>
            ) : null}
            <li>{`STATUS — ${SITE_CONTACT.availability}`}</li>
          </ul>
        </div>

        <div className={styles.mascotWrap}>
          <MascotClipStage
            className={styles.mascotImage}
            height={240}
            media={MASCOT_CLIPS.seatedCoding}
            width={240}
          />
        </div>
      </div>
    </section>
  );
}
