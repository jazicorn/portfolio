import { createFileRoute, notFound } from '@tanstack/react-router';
import { CaseStudyArchitecture } from '../../components/case-study/CaseStudyArchitecture';
import { CaseStudyGallery } from '../../components/case-study/CaseStudyGallery';
import { CaseStudyHero } from '../../components/case-study/CaseStudyHero';
import { CaseStudyNarrative } from '../../components/case-study/CaseStudyNarrative';
import { CaseStudyNextHandoff } from '../../components/case-study/CaseStudyNextHandoff';
import { CaseStudyOutcomes } from '../../components/case-study/CaseStudyOutcomes';
import { getProjectPath } from '../../config/site';
import { getCaseStudyContext } from '../../lib/caseStudy';
import { buildPageHead } from '../../lib/seo';
import { useRouteMotion } from '../../motion/useRouteMotion';

export const Route = createFileRoute('/work/$slug')({
  loader: ({ params }) => {
    const context = getCaseStudyContext(params.slug);

    if (!context) {
      throw notFound();
    }

    return context;
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      const fallback = buildPageHead();

      return {
        meta: [...fallback.meta],
        links: [...fallback.links],
      };
    }

    const { project } = loaderData;
    const head = buildPageHead({
      title: project.title,
      description: project.summary,
      pathname: getProjectPath(project.slug),
      ogType: 'article',
    });

    return {
      meta: [...head.meta],
      links: [...head.links],
    };
  },
  component: ProjectDetailPage,
});

function ProjectDetailPage() {
  const { project, caseIndex, totalCases, nextProject, nextCaseIndex } = Route.useLoaderData();
  useRouteMotion(project.slug);

  return (
    <article aria-labelledby="project-heading">
      <CaseStudyHero caseIndex={caseIndex} project={project} totalCases={totalCases} />
      <CaseStudyNarrative sections={project.sections} />
      {project.architecture ? <CaseStudyArchitecture architecture={project.architecture} /> : null}
      {project.gallery ? <CaseStudyGallery figures={project.gallery} /> : null}
      {project.outcomes ? <CaseStudyOutcomes outcomes={project.outcomes} /> : null}
      <CaseStudyNextHandoff nextCaseIndex={nextCaseIndex} nextProject={nextProject} />
    </article>
  );
}
