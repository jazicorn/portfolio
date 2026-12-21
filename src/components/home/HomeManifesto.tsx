import { lazy, useState, type PointerEvent } from 'react';
import { SITE_ASSETS } from '../../config/site';
import { useStagePlayback } from '../../motion/useStagePlayback';
import { StageBoundaryView } from '../motion/WebGLStageBoundary';
import styles from './HomeManifesto.module.css';

const ManifestoChromeScene = lazy(() => import('./ManifestoChromeScene'));

interface NormalizedPointer {
  readonly x: number;
  readonly y: number;
}

/**
 * Full-bleed obsidian manifesto section matching Figma 02 — Manifesto,
 * featuring a lazy brushed-chrome 3D Astroid Star sculpture inside WebGLStageBoundary.
 */
export function HomeManifesto() {
  const stagePlayback = useStagePlayback({ requireWebGL2: true });
  const [pointer, setPointer] = useState<NormalizedPointer>({ x: 0, y: 0 });

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();

    if (rect.width <= 0 || rect.height <= 0) {
      return;
    }

    const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    setPointer({ x, y });
  };

  const handlePointerLeave = () => {
    setPointer({ x: 0, y: 0 });
  };

  const staticStar = (
    <div className={styles.staticArtifact}>
      <img alt="" height={22} src={SITE_ASSETS.accentAstroidStar} width={22} />
    </div>
  );

  return (
    <section
      aria-labelledby="manifesto-heading"
      className={styles.manifesto}
      id="manifesto"
      onPointerLeave={handlePointerLeave}
      onPointerMove={handlePointerMove}
    >
      <div aria-hidden="true" className={styles.gridOverlay}>
        <span className={styles.horizontalRule} />
        <span className={styles.verticalRule} />
        <span className={styles.crosshair} data-pos="tl" />
        <span className={styles.crosshair} data-pos="tr" />
        <span className={styles.crosshair} data-pos="bl" />
        <span className={styles.crosshair} data-pos="br" />
      </div>

      <div className={styles.inner} data-motion="reveal">
        <div className={styles.artifactStage}>
          <StageBoundaryView
            className={styles.artifactBoundary}
            controller={stagePlayback}
            label="Interactive 3D brushed-chrome Astroid Star sculpture"
            renderStage={({ isPlaying }) => (
              <ManifestoChromeScene
                isPlaying={isPlaying}
                pointerX={pointer.x}
                pointerY={pointer.y}
              />
            )}
            showControl={false}
            staticFallback={staticStar}
          />
        </div>

        <p className={styles.eyebrow}>JAZICORN // DEVELOPER TOOLS &amp; PLATFORM SYSTEMS</p>
        <h2 className={styles.statement} id="manifesto-heading">
          <span className={styles.statementLine}>Thinking in systems.</span>
          <span className={styles.statementLine}>
            Building with <span className={styles.serifAccent}>care.</span>
          </span>
        </h2>
        <p className={styles.supporting}>
          Focused on resilient front-end architecture, strict performance budgets, and deliberate
          visual craft.
        </p>

        {stagePlayback.playback.canTogglePlayback ? (
          <button
            aria-label={
              stagePlayback.isUserPaused ? 'Play 3D chrome artifact' : 'Pause 3D chrome artifact'
            }
            aria-pressed={stagePlayback.isUserPaused}
            className={styles.pauseButton}
            onClick={stagePlayback.togglePause}
            type="button"
          >
            {stagePlayback.isUserPaused ? '[ ▶ PLAY 3D ]' : '[ || PAUSE 3D ]'}
          </button>
        ) : null}
      </div>
    </section>
  );
}
