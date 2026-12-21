import { createFileRoute } from '@tanstack/react-router';
import { useCallback, useRef, useState } from 'react';
import { WorkArchiveSlider } from '../../components/work/WorkArchiveSlider';
import { WorkClosingBand } from '../../components/work/WorkClosingBand';
import { WorkGrid } from '../../components/work/WorkGrid';
import { WorkHeader } from '../../components/work/WorkHeader';
import { WorkIndexList } from '../../components/work/WorkIndexList';
import { ROUTES } from '../../config/site';
import { listProjects, listProjectTags } from '../../content/projects';
import { buildPageHead } from '../../lib/seo';
import { clampSlideIndex, filterProjectsByTag, type WorkLayoutMode } from '../../lib/workState';
import { useRouteMotion } from '../../motion/useRouteMotion';

export const Route = createFileRoute('/work/')({
  loader: () => {
    const projects = listProjects();

    return {
      projects,
      tags: listProjectTags(projects),
    };
  },
  head: () => {
    const head = buildPageHead({
      title: 'Work',
      description:
        'Explore Jasmine Anderson’s projects and the engineering decisions behind them, from API design to accessible web animation.',
      pathname: ROUTES.work,
    });

    return {
      meta: [...head.meta],
      links: [...head.links],
    };
  },
  component: WorkIndexPage,
});

function WorkIndexPage() {
  const { projects, tags } = Route.useLoaderData();
  useRouteMotion();
  const [layoutMode, setLayoutMode] = useState<WorkLayoutMode>('grid');
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [isSliderOpen, setIsSliderOpen] = useState(false);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const sliderTriggerRef = useRef<HTMLButtonElement | null>(null);

  const visibleProjects = filterProjectsByTag(projects, activeTag);
  const safeSlideIndex = clampSlideIndex(activeSlideIndex, visibleProjects.length);

  const handleSelectTag = useCallback((tag: string | null) => {
    setActiveTag(tag);
    setActiveSlideIndex(0);
  }, []);

  const handleResetFilter = useCallback(() => {
    setActiveTag(null);
    setActiveSlideIndex(0);
  }, []);

  const handleOpenSliderAt = useCallback(
    (index: number) => {
      if (visibleProjects.length === 0) {
        return;
      }

      setActiveSlideIndex(clampSlideIndex(index, visibleProjects.length));
      setIsSliderOpen(true);
    },
    [visibleProjects.length],
  );

  const handleOpenSlider = useCallback(() => {
    handleOpenSliderAt(safeSlideIndex);
  }, [handleOpenSliderAt, safeSlideIndex]);

  const handleCloseSlider = useCallback(() => {
    setIsSliderOpen(false);
  }, []);

  const handleSwitchFromSlider = useCallback((mode: WorkLayoutMode) => {
    setLayoutMode(mode);
    setIsSliderOpen(false);
  }, []);

  return (
    <>
      <WorkHeader
        activeTag={activeTag}
        isSliderOpen={isSliderOpen}
        layoutMode={layoutMode}
        onOpenSlider={handleOpenSlider}
        onSelectLayout={setLayoutMode}
        onSelectTag={handleSelectTag}
        sliderTriggerRef={sliderTriggerRef}
        tags={tags}
        totalCount={projects.length}
        visibleCount={visibleProjects.length}
      />

      {layoutMode === 'grid' ? (
        <WorkGrid
          activeTag={activeTag}
          onOpenSliderAt={handleOpenSliderAt}
          onResetFilter={handleResetFilter}
          projects={visibleProjects}
        />
      ) : (
        <WorkIndexList
          activeTag={activeTag}
          onOpenSliderAt={handleOpenSliderAt}
          onResetFilter={handleResetFilter}
          projects={visibleProjects}
        />
      )}

      <WorkClosingBand />

      <WorkArchiveSlider
        activeIndex={safeSlideIndex}
        isOpen={isSliderOpen}
        onChangeIndex={setActiveSlideIndex}
        onClose={handleCloseSlider}
        onSwitchLayout={handleSwitchFromSlider}
        projects={visibleProjects}
        returnFocusRef={sliderTriggerRef}
      />
    </>
  );
}
