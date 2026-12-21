import { Link } from '@tanstack/react-router';
import { MASCOT_CLIPS } from '../../config/mascotClips';
import { ROUTES, SITE_ASSETS, SITE_CONTACT, SITE_META } from '../../config/site';
import type { ProfileDetails } from '../../content/profile';
import { useEasternTime } from '../../lib/useEasternTime';
import { MascotClipStage } from '../motion/MascotClipStage';
import styles from './InfoHero.module.css';

export interface InfoHeroProps {
  readonly bioParagraphs: readonly string[];
  readonly profile: ProfileDetails;
}

/**
 * Info page hero matching Figma 01 — Hero & Bio with oversized subtle JZ watermark,
 * editorial statement, bio CTAs, bracketed Chrome Headphones mascot, and Quick Facts.
 */
export function InfoHero({ bioParagraphs, profile }: InfoHeroProps) {
  const easternTime = useEasternTime();
  const eyebrowText = easternTime
    ? `INFO  //  ${SITE_META.author.toUpperCase()} (JAZICORN)  ·  ${easternTime}`
    : `INFO  //  ${SITE_META.author.toUpperCase()} (JAZICORN)`;
  const isExternalResume = Boolean(profile.resumeHref?.startsWith('https://'));

  return (
    <section aria-labelledby="about-heading" className={styles.section}>
      <div aria-hidden="true" className={styles.monogramMask}>
        <span className={styles.monogramText}>JZ</span>
        <span className={styles.marginHairline} />
      </div>

      <div className={styles.inner}>
        <div aria-hidden="true" className={styles.crosshairRow}>
          <span className={styles.crosshair} />
          <span className={styles.crosshair} />
        </div>

        <header className={styles.statementBlock} data-motion="hero">
          <p className={styles.eyebrow}>{eyebrowText}</p>
          <h1 className={styles.heading} id="about-heading">
            <span>Creative developer building interactive systems, </span>
            <span className={styles.serifAccent}>developer tools</span>
            <span> &amp; the platforms behind them.</span>
          </h1>
        </header>

        <div className={styles.bioGrid}>
          <div className={styles.bioColumn}>
            {bioParagraphs.map((paragraph, index) => (
              <p
                className={index === 0 ? styles.leadParagraph : styles.bodyParagraph}
                key={paragraph}
              >
                {paragraph}
              </p>
            ))}

            <div className={styles.ctaRow}>
              <Link className={styles.primaryCta} to={ROUTES.contact}>
                <span>START A CONVERSATION</span>
                <span aria-hidden="true">↗</span>
              </Link>

              {profile.resumeHref ? (
                <a
                  className={styles.secondaryCta}
                  href={profile.resumeHref}
                  rel={isExternalResume ? 'noopener noreferrer' : undefined}
                  target={isExternalResume ? '_blank' : undefined}
                >
                  <span>RESUME / CV</span>
                  <span aria-hidden="true">↓</span>
                </a>
              ) : null}
            </div>
          </div>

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
            <MascotClipStage
              className={styles.mascotImage}
              height={268}
              media={MASCOT_CLIPS.chromeHeadphones}
              width={268}
            />
          </div>

          <dl className={styles.factsColumn}>
            <div className={styles.factItem}>
              <dt className={styles.factTerm}>LOCATION</dt>
              <dd className={styles.factValue}>{SITE_CONTACT.location}</dd>
            </div>

            {profile.currently ? (
              <div className={styles.factItem}>
                <dt className={styles.factTerm}>CURRENTLY</dt>
                <dd className={styles.factValue}>{profile.currently}</dd>
              </div>
            ) : null}

            <div className={styles.factItem}>
              <dt className={styles.factTerm}>DISCIPLINES</dt>
              <dd className={styles.factValue}>{profile.disciplines}</dd>
            </div>

            <div className={styles.factItem}>
              <dt className={styles.factTerm}>STATUS</dt>
              <dd className={styles.statusValue}>
                <span aria-hidden="true" className={styles.signalDot} />
                <span>{SITE_CONTACT.availability}</span>
              </dd>
            </div>

            {profile.nowPlaying ? (
              <div className={styles.factItem}>
                <dt className={styles.factTermIcon}>
                  <img alt="" height={12} src={SITE_ASSETS.accentEqMeter} width={12} />
                  <span>NOW PLAYING</span>
                </dt>
                <dd className={styles.factValue}>{profile.nowPlaying}</dd>
              </div>
            ) : null}
          </dl>
        </div>
      </div>
    </section>
  );
}
