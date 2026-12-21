import { Link } from '@tanstack/react-router';
import { DESTINATION_MATCH, ROUTES, SITE_ASSETS } from '../../config/site';
import type { ProjectEntry, ProjectLink } from '../../content/types';
import { formatProjectIndex } from '../../lib/homeState';
import { formatTwoDigitNumber } from '../../lib/workState';
import { CaseStudyHeroPlate } from './CaseStudyHeroPlate';
import styles from './CaseStudyHero.module.css';

export interface CaseStudyHeroProps {
  readonly project: ProjectEntry;
  readonly caseIndex: number;
  readonly totalCases: number;
}

/**
 * Case Study Hero matching Figma 01 — Hero & Metadata with breadcrumb rail,
 * corner crosshairs, metadata ledger, and framed hero figure plate.
 */
export function CaseStudyHero({ project, caseIndex, totalCases }: CaseStudyHeroProps) {
  const liveLink = project.links.find((link) => link.kind === 'live');

  return (
    <section aria-labelledby="project-heading" className={styles.section}>
      <div className={styles.rail}>
        <div className={styles.railInner}>
          <nav aria-label="Breadcrumb">
            <Link activeOptions={DESTINATION_MATCH} className={styles.backLink} to={ROUTES.work}>
              ← ALL WORKS
            </Link>
          </nav>

          <p className={styles.caseCounter}>
            {`CASE  ${formatProjectIndex(caseIndex)}  OF  ${formatTwoDigitNumber(totalCases)}`}
          </p>

          {project.links.length > 0 ? (
            <ul aria-label="Project links" className={styles.railLinks}>
              {project.links.map((link) => (
                <li key={`${link.kind}-${link.href}`}>
                  <RailProjectLink link={link} />
                </li>
              ))}
            </ul>
          ) : (
            <span aria-hidden="true" className={styles.railSpacer} />
          )}
        </div>
      </div>

      <div className={styles.inner}>
        <div aria-hidden="true" className={styles.crosshairRow}>
          <span className={styles.crosshair} />
          <span className={styles.crosshair} />
        </div>

        <header className={styles.titleRow} data-motion="hero">
          <h1 className={styles.heading} id="project-heading">
            {project.title}
          </h1>
          <p className={styles.summary}>{project.summary}</p>
        </header>

        <dl className={styles.ledger}>
          <div className={styles.ledgerCell}>
            <dt className={styles.ledgerTerm}>YEAR</dt>
            <dd className={styles.ledgerValue}>{project.year}</dd>
          </div>
          <div className={styles.ledgerCell}>
            <dt className={styles.ledgerTerm}>ROLE</dt>
            <dd className={styles.ledgerValue}>{project.role}</dd>
          </div>
          {project.discipline ? (
            <div className={styles.ledgerCell}>
              <dt className={styles.ledgerTerm}>DISCIPLINE</dt>
              <dd className={styles.ledgerValue}>{project.discipline}</dd>
            </div>
          ) : null}
          {project.tags.length > 0 ? (
            <div className={styles.ledgerCell}>
              <dt className={styles.ledgerTerm}>STACK</dt>
              <dd className={styles.ledgerValue}>{project.tags.join(' · ')}</dd>
            </div>
          ) : null}
        </dl>

        <CaseStudyHeroPlate liveLink={liveLink} project={project} />
      </div>
    </section>
  );
}

interface RailProjectLinkProps {
  readonly link: ProjectLink;
}

function RailProjectLink({ link }: RailProjectLinkProps) {
  const isExternal = link.href.startsWith('https://');
  const isLive = link.kind === 'live';

  return (
    <a
      className={isLive ? styles.liveLink : styles.secondaryLink}
      href={link.href}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      target={isExternal ? '_blank' : undefined}
    >
      {isLive ? <img alt="" height={13} src={SITE_ASSETS.accentLivePulse} width={13} /> : null}
      <span>{`${link.label.toUpperCase()} ↗`}</span>
    </a>
  );
}
