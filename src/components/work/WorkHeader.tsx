import { Link } from '@tanstack/react-router';
import type { RefObject } from 'react';
import { ROUTES } from '../../config/site';
import { formatTwoDigitNumber, type WorkLayoutMode } from '../../lib/workState';
import styles from './WorkHeader.module.css';

export interface WorkHeaderProps {
  readonly totalCount: number;
  readonly visibleCount: number;
  readonly layoutMode: WorkLayoutMode;
  readonly isSliderOpen: boolean;
  readonly tags: readonly string[];
  readonly activeTag: string | null;
  readonly sliderTriggerRef: RefObject<HTMLButtonElement | null>;
  readonly onSelectLayout: (mode: WorkLayoutMode) => void;
  readonly onOpenSlider: () => void;
  readonly onSelectTag: (tag: string | null) => void;
}

/**
 * Full-bleed Work Index header with Case Study breadcrumb rail, Figma view switcher
 * (`[ ⊞ GRID ]`, `[ ≡ INDEX ]`, `[ ◫ SLIDER ]`), display title, and optional tag filters.
 */
export function WorkHeader({
  totalCount,
  visibleCount,
  layoutMode,
  isSliderOpen,
  tags,
  activeTag,
  sliderTriggerRef,
  onSelectLayout,
  onOpenSlider,
  onSelectTag,
}: WorkHeaderProps) {
  const countTelemetry = formatWorkTelemetry(totalCount, visibleCount, activeTag);
  const canOpenSlider = visibleCount > 0;

  return (
    <section aria-labelledby="work-heading" className={styles.section}>
      <div className={styles.rail}>
        <div className={styles.railInner}>
          <Link className={styles.backLink} to={ROUTES.home}>
            ← HOME
          </Link>

          <p aria-live="polite" className={styles.telemetry}>
            {countTelemetry}
          </p>

          <div aria-label="Work view mode" className={styles.viewSwitcher} role="group">
            <button
              aria-pressed={!isSliderOpen && layoutMode === 'grid'}
              className={
                !isSliderOpen && layoutMode === 'grid' ? styles.modeButtonActive : styles.modeButton
              }
              onClick={() => onSelectLayout('grid')}
              type="button"
            >
              [ ⊞ GRID ]
            </button>
            <button
              aria-pressed={!isSliderOpen && layoutMode === 'index'}
              className={
                !isSliderOpen && layoutMode === 'index'
                  ? styles.modeButtonActive
                  : styles.modeButton
              }
              onClick={() => onSelectLayout('index')}
              type="button"
            >
              [ ≡ INDEX ]
            </button>
            <button
              aria-haspopup="dialog"
              aria-pressed={isSliderOpen}
              className={isSliderOpen ? styles.modeButtonActive : styles.modeButton}
              disabled={!canOpenSlider}
              onClick={onOpenSlider}
              ref={sliderTriggerRef}
              type="button"
            >
              [ ◫ SLIDER ]
            </button>
          </div>
        </div>
      </div>

      <div className={styles.inner}>
        <div aria-hidden="true" className={styles.crosshairRow}>
          <span className={styles.crosshair} />
          <span className={styles.crosshair} />
        </div>

        <div className={styles.titleRow} data-motion="hero">
          <h1 className={styles.heading} id="work-heading">
            <span>Selected </span>
            <span className={styles.serifAccent}>Work.</span>
          </h1>
          <p className={styles.summary}>
            Software architecture, interactive systems, and tactile web interfaces engineered for
            clarity, accessibility, and speed.
          </p>
        </div>

        {tags.length > 0 ? (
          <div aria-label="Filter projects by topic" className={styles.filterBar} role="group">
            <span className={styles.filterLabel}>FILTER //</span>
            <button
              aria-pressed={activeTag === null}
              className={activeTag === null ? styles.filterButtonActive : styles.filterButton}
              onClick={() => onSelectTag(null)}
              type="button"
            >
              ALL
            </button>
            {tags.map((tag) => {
              const isSelected = activeTag === tag;

              return (
                <button
                  aria-pressed={isSelected}
                  className={isSelected ? styles.filterButtonActive : styles.filterButton}
                  key={tag}
                  onClick={() => onSelectTag(tag)}
                  type="button"
                >
                  {tag.toUpperCase()}
                </button>
              );
            })}
          </div>
        ) : null}
      </div>
    </section>
  );
}

function formatWorkTelemetry(
  totalCount: number,
  visibleCount: number,
  activeTag: string | null,
): string {
  if (totalCount === 0) {
    return 'WORK INDEX  //  IN PREPARATION';
  }

  if (activeTag) {
    return `WORK INDEX  //  ${formatTwoDigitNumber(visibleCount)} OF ${formatTwoDigitNumber(totalCount)}`;
  }

  return `WORK INDEX  //  ${formatTwoDigitNumber(totalCount)} WORKS`;
}
