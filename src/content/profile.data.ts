import type { CapabilityGroup, ExperienceEntry, PrincipleItem, ProfileDetails } from './profile';

/**
 * Profile quick-facts metadata for the Info route.
 * Temporary visual preview values (`currently`, `nowPlaying`) mirror the Figma mockup
 * and should be replaced with final personal details prior to production launch.
 */
export const PROFILE_DETAILS: ProfileDetails = {
  disciplines: 'Systems · Interactive · 3D',
  currently: 'Lorem Studio · Lead Eng',
  nowPlaying: 'Shibuya Ambient Vol. 2',
  resumeHref: '/resume-preview.pdf',
};

/**
 * Core engineering bio paragraphs displayed in the Info hero.
 */
export const PROFILE_BIO: readonly string[] = [
  'I design and engineer resilient web applications, editorial interfaces, and real-time interactive tools with an emphasis on strict type safety, speed, and tactile craft.',
  'Working across systems architecture, modern CSS, accessibility, and progressive WebGL stages, I aim to ship software that stays fast on every device and calm under complexity.',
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
 * Temporary Figma visual preview placeholders for local layout review.
 * Replace with verified career history prior to production launch.
 */
export const EXPERIENCE_ENTRIES: readonly ExperienceEntry[] = [
  {
    id: 'lead-frontend-engineer',
    period: '2024 — NOW',
    startYear: 2024,
    isCurrent: true,
    role: 'Lead Frontend Engineer',
    company: 'Lorem Studio',
    stack: ['TypeScript', 'React', 'WebGL'],
  },
  {
    id: 'senior-design-engineer',
    period: '2022 — 2024',
    startYear: 2022,
    isCurrent: false,
    role: 'Senior Design Engineer',
    company: 'Kuro Interactive',
    stack: ['Design Systems', 'Motion', 'GLSL'],
  },
  {
    id: 'full-stack-developer',
    period: '2020 — 2022',
    startYear: 2020,
    isCurrent: false,
    role: 'Full-Stack Developer',
    company: 'Vero Labs',
    stack: ['Cloudflare', 'Node', 'Architecture'],
  },
  {
    id: 'creative-developer',
    period: '2019 — 2020',
    startYear: 2019,
    isCurrent: false,
    role: 'Creative Developer',
    company: 'Solis Digital',
    stack: ['Interactive Web', 'CSS', 'Canvas'],
  },
];

/**
 * Three-column capabilities and stack index matching Figma 04 — Capabilities & Stack.
 */
export const CAPABILITY_GROUPS: readonly CapabilityGroup[] = [
  {
    id: 'engineering-systems',
    title: 'Engineering & Systems',
    items: [
      'TypeScript & Modern JavaScript',
      'React, TanStack Start, Vite & SSR Architecture',
      'Cloudflare Workers, D1 & Edge Systems',
      'Design Systems & Token Pipelines',
      'Accessibility & Core Web Vitals',
    ],
  },
  {
    id: 'interactive-3d',
    title: 'Interactive & 3D',
    items: [
      'Three.js, WebGL & Custom GLSL Shaders',
      'GSAP, Lenis Smooth Scroll & Physics',
      'Micro-Interactions & Kinetic Type',
      'Canvas & Generative ASCII Graphics',
      'Reduced-Motion Progressive Fallbacks',
    ],
  },
  {
    id: 'design-tooling',
    title: 'Design & Tooling',
    items: [
      'Figma Systems & Prototyping',
      'Editorial Grid & Art Direction',
      'Automated Testing & CI/CD Workflows',
      'Technical Writing & Architecture Docs',
      'Developer Tooling & CLI Utilities',
    ],
  },
];
