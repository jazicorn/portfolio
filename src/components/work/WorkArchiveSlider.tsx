import { Link } from '@tanstack/react-router';
import { useEffect, useRef, type RefObject } from 'react';
import { isProjectNavigable } from '../../content/projects';
import type { ProjectEntry } from '../../content/types';
import { canHandleShortcut } from '../../lib/navigation';
import { useOverlayDialog } from '../../lib/useOverlayDialog';
import {
  clampSlideIndex,
  formatSlideCounter,
  formatSlideDescription,
  formatTwoDigitNumber,
  getAdjacentSlideIndices,
  stepSlideIndex,
  type WorkLayoutMode,
} from '../../lib/workState';
import { WorkSliderStage } from './WorkSliderStage';
import styles from './WorkArchiveSlider.module.css';

export interface WorkArchiveSliderProps {
  readonly isOpen: boolean;
  readonly projects: readonly ProjectEntry[];
  readonly activeIndex: number;
  readonly returnFocusRef: RefObject<HTMLElement | null>;
  readonly onChangeIndex: (nextIndex: number) => void;
  readonly onSwitchLayout: (mode: WorkLayoutMode) => void;
  readonly onClose: () => void;
}

/**
 * Full-viewport dark project slider overlay matching Figma 06 — Overlay / Archive Slider,
 * with keyboard arrow navigation, pointer drag/scrub, focus trapping, and view switching.
 */
export function WorkArchiveSlider({
  isOpen,
  projects,
  activeIndex,
  returnFocusRef,
  onChangeIndex,
  onSwitchLayout,
  onClose,
}: WorkArchiveSliderProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const nextButtonRef = useRef<HTMLButtonElement | null>(null);

  useOverlayDialog({
    isOpen: isOpen && projects.length > 0,
    dialogRef,
    initialFocusRef: closeButtonRef,
    returnFocusRef,
    onClose,
  });

  const total = projects.length;
  const safeIndex = clampSlideIndex(activeIndex, total);

  useSliderArrowKeys({ isOpen, total, safeIndex, onChangeIndex });

  // A case-study link can disappear under keyboard focus when the slide changes.
  useEffect(() => {
    if (isOpen && document.activeElement === document.body) nextButtonRef.current?.focus();
  }, [isOpen, safeIndex]);

  if (!isOpen || total === 0) {
    return null;
  }

  const activeProject = projects[safeIndex];

  if (!activeProject) {
    return null;
  }

  const { prevIndex, nextIndex } = getAdjacentSlideIndices(safeIndex, total);
  const prevProject = prevIndex !== null ? projects[prevIndex] : undefined;
  const nextProject = nextIndex !== null ? projects[nextIndex] : undefined;
  const hasMultiple = total > 1;
  const isActiveNavigable = isProjectNavigable(activeProject);

  const handleStep = (delta: -1 | 1) => {
    if (!hasMultiple) {
      return;
    }

    onChangeIndex(stepSlideIndex(safeIndex, total, delta));
  };

  return (
    <div
      aria-label="Work archive slider"
      aria-modal="true"
      className={styles.overlay}
      data-lenis-prevent=""
      ref={dialogRef}
      role="dialog"
    >
      <div className={styles.topBar}>
        <p aria-hidden="true" className={styles.counter}>
          {`ARCHIVE SLIDER  //  ${formatSlideCounter(safeIndex, total)}`}
        </p>
        <span aria-atomic="true" className="srOnly" role="status">
          {formatSlideDescription(activeProject.title, safeIndex, total)}
        </span>

        <div aria-label="Switch work view" className={styles.viewSwitcher} role="group">
          <button
            className={styles.viewButton}
            onClick={() => onSwitchLayout('grid')}
            type="button"
          >
            [ ⊞ GRID ]
          </button>
          <button
            className={styles.viewButton}
            onClick={() => onSwitchLayout('index')}
            type="button"
          >
            [ ≡ INDEX ]
          </button>
          <button aria-pressed="true" className={styles.viewButtonActive} type="button">
            [ ◫ SLIDER ]
          </button>
        </div>

        <button className={styles.closeButton} onClick={onClose} ref={closeButtonRef} type="button">
          [close ×]
        </button>
      </div>

      <div className={styles.body}>
        <WorkSliderStage
          activeIndex={safeIndex}
          activeProject={activeProject}
          nextIndex={nextIndex}
          nextProject={nextProject}
          onSelectIndex={onChangeIndex}
          onStep={handleStep}
          prevIndex={prevIndex}
          prevProject={prevProject}
          total={total}
        />

        <div className={styles.infoRow}>
          <div className={styles.metaGroup}>
            {isActiveNavigable ? (
              <Link
                className={styles.titleLink}
                onClick={onClose}
                params={{ slug: activeProject.slug }}
                to="/work/$slug"
              >
                {activeProject.title}
              </Link>
            ) : (
              <span className={styles.titleStatic}>{activeProject.title}</span>
            )}
            <div className={styles.metaLine}>
              <span>{`ROLE: ${activeProject.role}`}</span>
              {activeProject.tags.length > 0 ? (
                <span>{`STACK: ${activeProject.tags.join(' / ')}`}</span>
              ) : null}
              {isActiveNavigable ? (
                <Link
                  className={styles.caseStudyLink}
                  onClick={onClose}
                  params={{ slug: activeProject.slug }}
                  to="/work/$slug"
                >
                  READ CASE STUDY ↗
                </Link>
              ) : (
                <span className={styles.comingSoonLabel}>CASE STUDY COMING SOON</span>
              )}
            </div>
          </div>

          <div className={styles.navControls}>
            <button
              className={styles.prevButton}
              disabled={!hasMultiple}
              onClick={() => handleStep(-1)}
              type="button"
            >
              ← PREV
            </button>
            <button
              className={styles.nextButton}
              disabled={!hasMultiple}
              onClick={() => handleStep(1)}
              ref={nextButtonRef}
              type="button"
            >
              NEXT →
            </button>
          </div>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <nav aria-label="Slide index" className={styles.slideIndex}>
          {projects.map((project, index) => {
            const isCurrent = index === safeIndex;
            const num = formatTwoDigitNumber(index + 1);
            const label = `${num} ${project.title.toUpperCase()}`;

            return (
              <button
                aria-current={isCurrent ? 'true' : undefined}
                className={isCurrent ? styles.indexButtonActive : styles.indexButton}
                key={project.slug}
                onClick={() => onChangeIndex(index)}
                type="button"
              >
                {isCurrent ? `[ ${label} ]` : label}
              </button>
            );
          })}
        </nav>

        <p className={styles.hints}>
          {hasMultiple ? 'USE ← / → KEYS OR DRAG TO SCRUB · ' : null}[ ESC ] TO CLOSE
        </p>
      </div>
    </div>
  );
}

interface SliderArrowKeysOptions {
  readonly isOpen: boolean;
  readonly total: number;
  readonly safeIndex: number;
  readonly onChangeIndex: (nextIndex: number) => void;
}

function useSliderArrowKeys({
  isOpen,
  total,
  safeIndex,
  onChangeIndex,
}: SliderArrowKeysOptions): void {
  useEffect(() => {
    if (!isOpen || total <= 1) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.shiftKey || !canHandleShortcut(event)) return;
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onChangeIndex(stepSlideIndex(safeIndex, total, -1));
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        onChangeIndex(stepSlideIndex(safeIndex, total, 1));
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, total, safeIndex, onChangeIndex]);
}
