import type { CapabilityGroup, ExperienceEntry, PrincipleItem, ProfileDetails } from './profile';

/**
 * Profile quick-facts metadata for the Info route and Home telemetry strip.
 */
export const PROFILE_DETAILS: ProfileDetails = {
  disciplines: 'Developer Tools · Backend · Platform Systems',
  currently: 'Building local-first tools & MCP servers',
};

/**
 * Core engineering bio paragraphs displayed in the Info hero.
 */
export const PROFILE_BIO: readonly string[] = [
  'My path into engineering started in technical support, where I learned to work backwards from a problem, ask better questions, and understand what software looks like from the other side.',
  'Today, I build developer tools, APIs, and backend systems. I’m particularly interested in local-first software, AI tooling, and making complex systems easier to work with.',
  'Jazicorn is the name I publish under; Jasmine Anderson is the person behind it, and the unicorn is a mascot for the work rather than a separate brand.',
];

/**
 * Three engineering principles matching Figma 02 — Principles.
 */
export const PROFILE_PRINCIPLES: readonly PrincipleItem[] = [
  {
    id: 'performance',
    titleLines: ['Performance', 'is craft.'],
    description:
      'I think about what you’re waiting for on a slow connection. On this site, the writing arrives as HTML so you can read it while the animations load.',
  },
  {
    id: 'clarity',
    titleLines: ['Make the next', 'step clear.'],
    description:
      'A good error message tells you what went wrong and what to try next. I want that same clarity in an API, a README, or a whole interface.',
  },
  {
    id: 'playfulness',
    titleLines: ['Playfulness belongs', 'in systems.'],
    description:
      'I want the site to feel like me, even with motion turned off. That’s why I chose a still pose for each place Jazicorn shows up.',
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
    id: 'backend-platform-systems',
    title: 'Backend & Platform Systems',
    items: [
      'API & Data Contract Design',
      'TypeScript, Go, Java & Python',
      'SQL & Relational Data Modeling (SQL Server)',
      'Root Cause Analysis & Failure Recovery',
      'Cloudflare Workers, D1 & Edge Architecture',
    ],
  },
  {
    id: 'web-interface-engineering',
    title: 'Web & Interface Engineering',
    items: [
      'React, TanStack Start & Vite',
      'Design Tokens & Accessible UI (WCAG 2.2 AA)',
      'Automated Testing (Vitest, Jest, Storybook)',
      'Performance Budgets & Core Web Vitals',
      'Editorial Motion with Reduced-Motion Parity',
    ],
  },
  {
    id: 'developer-tooling-ai',
    title: 'Developer Tooling & AI',
    items: [
      'MCP Servers & Agent Tooling',
      'Local-First CLIs (Go, Node.js)',
      'RAG Pipelines & Eval-Driven Development',
      'CI/CD & GitHub Actions',
      'Technical Documentation, ADRs & Cross-Team Comms',
    ],
  },
];
