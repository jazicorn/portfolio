import { Link } from '@tanstack/react-router';
import { isProjectNavigable } from '../../content/projects';
import type { ProjectEntry } from '../../content/types';
import { formatProjectIndex } from '../../lib/homeState';
import { formatSlideDescription } from '../../lib/workState';
import { WorkEmptyState } from './WorkEmptyState';
import styles from './WorkGrid.module.css';

export interface WorkGridProps {
  readonly projects: readonly ProjectEntry[];
  readonly activeTag: string | null;
  readonly onResetFilter: () => void;
  readonly onOpenSliderAt: (index: number) => void;
}

/**
 * Asymmetric 12-column Work Index showcase grid with Japanese Shoji backdrop,
 * alternating obsidian and light plates, and coming-soon plate states.
 */
export function WorkGrid({ projects, activeTag, onResetFilter, onOpenSliderAt }: WorkGridProps) {
  return (
    <section aria-label="Projects showcase" className={styles.section}>
      <div aria-hidden="true" className={styles.shojiMask}>
        <span className={styles.shojiPanelTop} />
        <span className={styles.shojiPanelBottom} />
        <span className={styles.shojiRuleV1} />
        <span className={styles.shojiRuleV2} />
        <span className={styles.shojiRuleH} />
      </div>

      <div className={styles.inner}>
        {projects.length === 0 ? (
          <WorkEmptyState activeTag={activeTag} onResetFilter={onResetFilter} />
        ) : (
          <ul className={styles.grid} data-motion="stagger">
            {projects.map((project, index) => (
              <WorkGridCard
                index={index}
                key={project.slug}
                onOpenSliderAt={onOpenSliderAt}
                project={project}
                total={projects.length}
              />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

interface WorkGridCardProps {
  readonly total: number;
  readonly project: ProjectEntry;
  readonly index: number;
  readonly onOpenSliderAt: (index: number) => void;
}

function WorkGridCard({ project, index, total, onOpenSliderAt }: WorkGridCardProps) {
  const isDarkPlate = index % 2 === 0;
  const isWideCard = index % 3 === 0;
  const isNavigable = isProjectNavigable(project);
  const indexLabel = formatProjectIndex(index);
  const plateClassName = getPlateClassName(isDarkPlate, isNavigable);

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
            fetchPriority={index === 0 ? 'high' : 'auto'}
            loading={index === 0 ? 'eager' : 'lazy'}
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

      <div className={styles.plateBody}>
        <p className={styles.plateSummary}>{project.summary}</p>
        {project.tags.length > 0 ? (
          <p className={styles.plateStack}>{project.tags.join(' · ')}</p>
        ) : null}
      </div>

      <span className={isNavigable ? styles.viewCasePill : styles.comingSoonPill}>
        {isNavigable ? '[ VIEW CASE ]' : '[ COMING SOON ]'}
      </span>
    </>
  );

  return (
    <li className={isWideCard ? styles.itemWide : styles.itemNarrow}>
      <article className={styles.card}>
        {isNavigable ? (
          <Link className={plateClassName} params={{ slug: project.slug }} to="/work/$slug">
            {plateContent}
          </Link>
        ) : (
          <div className={plateClassName}>{plateContent}</div>
        )}

        <div className={styles.captionRow}>
          <h2 className={styles.captionHeading}>
            {isNavigable ? (
              <Link
                className={styles.captionTitle}
                params={{ slug: project.slug }}
                to="/work/$slug"
              >
                {`${indexLabel}  ${project.title}`}
              </Link>
            ) : (
              <span className={styles.captionTitleStatic}>{`${indexLabel}  ${project.title}`}</span>
            )}
          </h2>

          <div className={styles.captionMeta}>
            <button
              aria-haspopup="dialog"
              aria-label={`Slider: ${formatSlideDescription(project.title, index, total)}`}
              className={styles.sliderJump}
              onClick={() => onOpenSliderAt(index)}
              type="button"
            >
              [ SLIDER ]
            </button>
            <span className={styles.captionYear}>
              {isNavigable ? `${project.year} ↗` : 'COMING SOON'}
            </span>
          </div>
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
