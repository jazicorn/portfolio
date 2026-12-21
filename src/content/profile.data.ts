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
  'I build developer tools, resilient web applications, and backend platforms to solve problems I’ve run into myself—bringing together full-lifecycle engineering and customer-facing root-cause investigation.',
  'Across TypeScript, Go, Java, Python, and SQL, I focus on clear API and data contracts, testable boundaries, accessibility, and documentation that lets the next engineer move without guesswork.',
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
