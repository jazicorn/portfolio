import { createFileRoute } from '@tanstack/react-router';
import { InfoCapabilities } from '../components/info/InfoCapabilities';
import { InfoClosingCta } from '../components/info/InfoClosingCta';
import { InfoExperience } from '../components/info/InfoExperience';
import { InfoHero } from '../components/info/InfoHero';
import { InfoPrinciples } from '../components/info/InfoPrinciples';
import {
  CAPABILITY_GROUPS,
  EXPERIENCE_ENTRIES,
  PROFILE_BIO,
  PROFILE_DETAILS,
  PROFILE_PRINCIPLES,
} from '../content/profile.data';
import { createStaticPageHead } from '../lib/seo';
import { buildProfilePageStructuredData, buildStructuredDataScript } from '../lib/structuredData';
import { useRouteMotion } from '../motion/useRouteMotion';

export const Route = createFileRoute('/about')({
  head: createStaticPageHead(
    'about',
    'How Jasmine Anderson went from technical support to software engineering, and why she cares about the tools developers use every day.',
    { scripts: [buildStructuredDataScript(buildProfilePageStructuredData())] },
  ),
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
