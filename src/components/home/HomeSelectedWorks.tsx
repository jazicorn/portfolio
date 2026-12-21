import { Link } from '@tanstack/react-router';
import { DESTINATION_MATCH, ROUTES } from '../../config/site';
import { isProjectNavigable } from '../../content/projects';
import type { ProjectEntry } from '../../content/types';
import { formatProjectIndex } from '../../lib/homeState';
import { formatWorkCountLabel } from '../../lib/navigation';
import styles from './HomeSelectedWorks.module.css';

export interface HomeSelectedWorksProps {
  readonly projects: readonly ProjectEntry[];
}

/**
 * Full-bleed Selected Works showcase with Japanese Shoji Aperture architectural mask
 * matching Figma 03 — Selected Works, distinguishing live case studies from coming-soon slots.
 */
export function HomeSelectedWorks({ projects }: HomeSelectedWorksProps) {
  return (
    <section aria-labelledby="selected-works-heading" className={styles.section}>
      <div aria-hidden="true" className={styles.shojiMask}>
        <span className={styles.shojiPanelTop} />
        <span className={styles.shojiPanelBottom} />
        <span className={styles.shojiRuleV1} />
        <span className={styles.shojiRuleV2} />
        <span className={styles.shojiRuleH} />
        <span className={styles.shojiDot} />
      </div>

      <div className={styles.inner}>
        <header className={styles.header}>
          <h2 className={styles.heading} id="selected-works-heading">
            Selected Works
          </h2>
          <div className={styles.headerMeta}>
            <span>{formatWorkCountLabel(projects.length).toUpperCase()}</span>
            <Link activeOptions={DESTINATION_MATCH} className={styles.allWorkLink} to={ROUTES.work}>
              VIEW ALL WORK ↗
            </Link>
          </div>
        </header>

        {projects.length === 0 ? (
          <div className={styles.emptyPlate}>
            <p className={styles.emptyEyebrow}>SELECTED WORKS // IN PREPARATION</p>
            <p className={styles.emptyBody}>
              Case studies are currently being authored and will appear here automatically once
              published.
            </p>
            <Link activeOptions={DESTINATION_MATCH} className={styles.emptyLink} to={ROUTES.work}>
              Open work archive ↗
            </Link>
          </div>
        ) : (
          <ul className={styles.grid} data-motion="stagger">
            {projects.map((project, index) => (
              <SelectedWorkCard index={index} key={project.slug} project={project} />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

interface SelectedWorkCardProps {
  readonly project: ProjectEntry;
  readonly index: number;
}

function SelectedWorkCard({ project, index }: SelectedWorkCardProps) {
  const isDarkPlate = index % 2 === 0;
  const isLeadCard = index === 0 || index === 3;
  const isNavigable = isProjectNavigable(project);
  const plateClassName = getPlateClassName(isDarkPlate, isNavigable);
  const indexLabel = formatProjectIndex(index);

  const plateContent = (
    <>
      <span className={styles.plateTag}>
        {`FIG. ${indexLabel} // ${project.role.toUpperCase()}`}
      </span>

      <div className={styles.mediaFrame}>
        {project.heroMedia?.src ? (
          <img
            alt={project.heroMedia.alt ?? `${project.title} preview`}
            className={styles.mediaImage}
            decoding="async"
            height={project.heroMedia.height ?? 630}
            loading="lazy"
            src={project.heroMedia.src}
            width={project.heroMedia.width ?? 1200}
          />
        ) : (
          <div className={styles.comingSoonVisual}>
            <span className={styles.comingSoonStamp}>COMING SOON</span>
            <span
              className={styles.comingSoonSub}
            >{`${indexLabel} // CASE STUDY IN PROGRESS`}</span>
          </div>
        )}
      </div>

      <span className={styles.plateSummary}>{project.summary}</span>

      <span className={isNavigable ? styles.viewCasePill : styles.comingSoonPill}>
        {isNavigable ? '[ VIEW CASE ]' : '[ COMING SOON ]'}
      </span>
    </>
  );

  return (
    <li className={isLeadCard ? styles.itemWide : styles.itemNarrow}>
      <article className={styles.card}>
        {isNavigable ? (
          <Link className={plateClassName} params={{ slug: project.slug }} to="/work/$slug">
            {plateContent}
          </Link>
        ) : (
          <div className={plateClassName}>{plateContent}</div>
        )}

        <div className={styles.captionRow}>
          {isNavigable ? (
            <Link className={styles.captionTitle} params={{ slug: project.slug }} to="/work/$slug">
              {`${indexLabel}  ${project.title}`}
            </Link>
          ) : (
            <span className={styles.captionTitleStatic}>{`${indexLabel}  ${project.title}`}</span>
          )}
          <span className={styles.captionYear}>
            {isNavigable ? `${project.year} ↗` : 'COMING SOON'}
          </span>
        </div>
      </article>
    </li>
  );
}

function getPlateClassName(isDarkPlate: boolean, isNavigable: boolean): string {
  const toneClass = (isDarkPlate ? styles.plateDark : styles.plateLight) ?? '';
  const staticClass = styles.plateStatic ?? '';
  return isNavigable ? toneClass : `${toneClass} ${staticClass}`.trim();
}
