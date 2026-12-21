import { createFileRoute } from '@tanstack/react-router';
import { InfoCapabilities } from '../components/info/InfoCapabilities';
import { InfoClosingCta } from '../components/info/InfoClosingCta';
import { InfoExperience } from '../components/info/InfoExperience';
import { InfoHero } from '../components/info/InfoHero';
import { InfoPrinciples } from '../components/info/InfoPrinciples';
import { ROUTES } from '../config/site';
import {
  CAPABILITY_GROUPS,
  EXPERIENCE_ENTRIES,
  PROFILE_BIO,
  PROFILE_DETAILS,
  PROFILE_PRINCIPLES,
} from '../content/profile.data';
import { buildPageHead } from '../lib/seo';
import { useRouteMotion } from '../motion/useRouteMotion';

export const Route = createFileRoute('/about')({
  head: () => {
    const head = buildPageHead({
      title: 'Info',
      description:
        'How Jasmine Anderson went from technical support to software engineering, and why she cares about the tools developers use every day.',
      pathname: ROUTES.about,
    });

    return {
      meta: [...head.meta],
      links: [...head.links],
    };
  },
  component: AboutPage,
});

function AboutPage() {
  useRouteMotion();

  return (
    <article aria-labelledby="about-heading">
      <InfoHero bioParagraphs={PROFILE_BIO} profile={PROFILE_DETAILS} />
      <InfoPrinciples principles={PROFILE_PRINCIPLES} />
      <InfoExperience entries={EXPERIENCE_ENTRIES} />
      <InfoCapabilities groups={CAPABILITY_GROUPS} />
      <InfoClosingCta />
    </article>
  );
}
