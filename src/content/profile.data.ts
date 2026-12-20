import type { CapabilityGroup, ExperienceEntry, PrincipleItem, ProfileDetails } from './profile';

/**
 * Profile quick-facts metadata for the Info route and Home telemetry strip.
 */
export const PROFILE_DETAILS: ProfileDetails = {
  disciplines: 'Backend · Web · Developer Tools',
  currently: 'Building developer tools & AI platforms',
};

/**
 * Core engineering bio paragraphs displayed in the Info hero.
 */
export const PROFILE_BIO: readonly string[] = [
  'I build developer tools, resilient web applications, and backend platforms to solve problems I’ve run into myself—bringing together full-lifecycle engineering and customer-facing root-cause investigation.',
  'Across Java REST APIs, TypeScript, React, Python, and SQL, I focus on clean architecture, accessibility, automated testing, and AI-assisted workflows that stay reliable for both engineers and the people using the software.',
];

/**
 * Three engineering principles matching Figma 02 — Principles.
 */
export const PROFILE_PRINCIPLES: readonly PrincipleItem[] = [
  {
    id: 'performance',
    titleLines: ['Performance', 'is craft.'],
    description:
      'Lean bundles, zero layout shift, and edge-first static delivery respect every visitor’s time and device before a single transition runs.',
  },
  {
    id: 'restraint',
    titleLines: ['Restraint makes', 'detail louder.'],
    description:
      'Sharp geometry, disciplined typography, and clear visual hierarchy let intentional moments carry weight instead of competing for attention.',
  },
  {
    id: 'playfulness',
    titleLines: ['Playfulness belongs', 'in systems.'],
    description:
      'Interactive craft, motion, and expressive character work best when built on accessible, keyboard-operable, reduced-motion-safe foundations.',
  },
];

/**
 * Career experience ledger displayed on the Info route.
 */
export const EXPERIENCE_ENTRIES: readonly ExperienceEntry[] = [
  {
    id: 'thoughtworks-software-developer',
    period: '2025 — 2026',
    startYear: 2025,
    isCurrent: false,
    role: 'Software Developer',
    company: 'Thoughtworks',
    stack: ['Java', 'REST APIs', 'TypeScript', 'SQL'],
  },
  {
    id: 'relativity-technical-support-specialist',
    period: '2025',
    startYear: 2025,
    isCurrent: false,
    role: 'Technical Support Specialist',
    company: 'Relativity',
    stack: ['SQL Server', 'Enterprise SaaS', 'Root Cause'],
  },
  {
    id: 'leadventure-tech-support-specialist-iii',
    period: '2022 — 2025',
    startYear: 2022,
    isCurrent: false,
    role: 'Tech Support Specialist III',
    company: 'LeadVenture™',
    stack: ['JavaScript', 'HTML/CSS', 'REST APIs'],
  },
];

/**
 * Three-column capabilities and stack index matching Figma 04 — Capabilities & Stack.
 */
export const CAPABILITY_GROUPS: readonly CapabilityGroup[] = [
  {
    id: 'backend-systems',
    title: 'Backend & Systems',
    items: [
      'Java & REST API Services',
      'SQL & Relational Databases (SQL Server)',
      'TypeScript & Python',
      'Root Cause Analysis & Debugging',
      'Cloudflare Workers & Edge Architecture',
    ],
  },
  {
    id: 'frontend-web-craft',
    title: 'Frontend & Web Craft',
    items: [
      'React, TanStack Start & Vite',
      'Modern HTML, CSS / LESS & Design Tokens',
      'Accessibility (WCAG 2.2 AA) & SEO',
      'Automated Testing (Vitest, Jest, Storybook)',
      'Motion & Interactive Interfaces (GSAP, Lenis)',
    ],
  },
  {
    id: 'ai-engineering-workflow',
    title: 'AI & Engineering Workflow',
    items: [
      'Multi-Agent AI & RAG Pipelines (Pydantic AI)',
      'Eval-Driven Development',
      'AI-Assisted Engineering (Claude Code)',
      'CI/CD & GitHub Actions',
      'Technical Documentation & Cross-Team Comms',
    ],
  },
];
