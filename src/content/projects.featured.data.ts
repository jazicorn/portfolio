import { SITE_ASSETS } from '../config/site';
import type { ProjectEntry } from './types';

/**
 * Selected Works catalog (Slots A — 1 through A — 4).
 * `jazicorn-dev` is live and navigable; remaining slots stay marked `coming-soon`
 * until their real case studies are ready to publish.
 */
export const FEATURED_PREVIEW_PROJECTS: readonly ProjectEntry[] = [
  {
    slug: 'jazicorn-dev',
    title: 'jazicorn.dev',
    summary:
      'Personal developer portfolio engineered on React 19, TanStack Start, Vite+, and Cloudflare Workers—pairing WCAG 2.2 AA monochrome design tokens, Google Flow mascot animation, and a fail-closed contact backend.',
    year: 2026,
    role: 'Design & Software Engineer',
    discipline: 'Web Systems · Design Tokens · Edge',
    status: 'published',
    featured: true,
    sortOrder: 1,
    tags: ['TypeScript', 'React', 'TanStack Start', 'Cloudflare Workers'],
    links: [
      { label: 'Live Site', href: 'https://jazicorn.dev', kind: 'live' },
      { label: 'GitHub', href: 'https://github.com/jazicorn/portfolio', kind: 'repository' },
    ],
    heroMedia: {
      id: 'jazicorn-fig-01',
      label: 'FIG. 01  //  PORTFOLIO SYSTEM OVERVIEW',
      caption:
        'FIG. 01 — Monochrome-first editorial architecture with whisper-pastel route washes and Option B mascot identity.',
      tone: 'dark',
      src: SITE_ASSETS.ogImage,
      alt: 'jazicorn.dev monochrome editorial portfolio preview with Option B mascot',
      width: 1200,
      height: 630,
    },
    sections: [
      {
        eyebrow: 'CONTEXT  //  PROBLEM & APPROACH',
        heading: 'Building a fast portfolio without sacrificing craft.',
        accentWord: 'craft.',
        paragraphs: [
          'Developer portfolios often drift toward either heavy client-side JS bundles or generic dark-mode templates. jazicorn.dev was engineered from a clean slate around sharp 0px editorial geometry, strict WCAG 2.2 AA contrast tokens, and static edge prerendering.',
          'Every motion layer—GSAP + Lenis ScrollTrigger choreography and the Google Flow looping mascot stage—loads strictly on the client with reduced-motion parity, keyboard controls, and zero layout shift.',
        ],
      },
    ],
    architecture: {
      subtitle: 'EDGE PIPELINE  ·  ZERO-RUNTIME CSS',
      stages: [
        {
          label: 'STAGE 01',
          title: 'Vite+ & TanStack Start',
          description:
            'Typed file-based routing, Rolldown bundling, Oxlint, and Oxfmt under one CLI.',
        },
        {
          label: 'STAGE 02',
          title: 'Prerender & Lean Media',
          description: 'Static HTML + sitemap.xml alongside 720p WebM/MP4 video and WebP artwork.',
        },
        {
          label: 'STAGE 03',
          title: 'Cloudflare Edge Assets',
          description:
            'Immutable asset caching and security headers served from Cloudflare Workers.',
        },
        {
          label: 'STAGE 04',
          title: 'Fail-Closed Contact API',
          description: 'Server-side Turnstile siteverify gating Cloudflare Email Sending delivery.',
        },
      ],
      highlights: [
        {
          title: 'WCAG 2.2 AA Token System',
          description:
            'Every light canvas, pastel wash, and obsidian surface pairing is luminance-verified in Vanilla CSS Modules with zero CSS-in-JS overhead.',
        },
        {
          title: 'Reduced-Motion Parity',
          description:
            'GSAP choreography, Lenis scrolling, and the Hero mascot loop pause cleanly or fall back to crisp static renders under prefers-reduced-motion.',
        },
        {
          title: 'Fail-Closed Server Boundary',
          description:
            'The contact server function validates payloads, honeypots, and canonical Turnstile action/hostname checks before touching the Workers EMAIL binding.',
        },
      ],
    },
    gallery: [
      {
        id: 'jazicorn-fig-02',
        label: 'FIG. 02  //  OPTION B MASCOT IDENTITY',
        caption:
          'FIG. 02 — Cohesive Option B vinyl mascot renders optimized to 640×640 WebP and animated via Google Flow.',
        tone: 'light',
        src: SITE_ASSETS.mascotStandingHero,
        alt: 'Jazicorn Option B vinyl mascot standing in metallic silver streetwear',
        width: 640,
        height: 640,
      },
      {
        id: 'jazicorn-fig-03',
        label: 'FIG. 03  //  STUDIO WORKFLOW ARTWORK',
        caption:
          'FIG. 03 — Seated coding pose used in the Home About Teaser alongside live telemetry.',
        tone: 'dark',
        src: SITE_ASSETS.mascotSeatedCoding,
        alt: 'Jazicorn Option B vinyl mascot seated cross-legged coding on a silver laptop',
        width: 560,
        height: 560,
      },
    ],
    outcomes: [
      {
        category: 'MEDIA BUDGET',
        title: '96.9% WebP artwork savings & 57% video reduction',
        detail:
          'Resized mascot assets from 3.6 MB down to 111.6 KB in WebP and compressed the 48s Google Flow hero loop to 3.0 MB WebM / 4.0 MB MP4.',
      },
      {
        category: 'ACCESSIBILITY',
        title: 'WCAG 2.2 AA contrast & keyboard navigation',
        detail:
          'Verified contrast ratios across all surfaces, focus-trapped modal overlays, Lenis wheel isolation, and a quiet HUD pause control.',
      },
      {
        category: 'QUALITY GATES',
        title: 'Strict TypeScript 7, Oxlint & Vitest coverage',
        detail:
          'Pure domain validation, SEO builders, contact verification, and prerender asset filters are covered by fast focused unit tests in CI.',
      },
    ],
  },
  {
    slug: 'vero-archive',
    title: 'Vero Archive',
    summary:
      'Spatial interface systems and interactive dataset tooling — case study in preparation.',
    year: 2026,
    role: 'Design Engineer',
    discipline: 'Systems · Spatial UI',
    status: 'coming-soon',
    featured: true,
    sortOrder: 2,
    tags: ['TypeScript', 'React', 'Cloudflare'],
    links: [],
    sections: [],
  },
  {
    slug: 'kuro-studio',
    title: 'Kuro Studio',
    summary:
      'Editorial publishing workflows and high-contrast monochrome layout tooling — case study in preparation.',
    year: 2026,
    role: 'Frontend Engineer',
    discipline: 'Editorial · Design Systems',
    status: 'coming-soon',
    featured: true,
    sortOrder: 3,
    tags: ['TypeScript', 'CSS Modules', 'Accessibility'],
    links: [],
    sections: [],
  },
  {
    slug: 'sora-wavefield',
    title: 'Sora Wavefield',
    summary:
      'Interactive visualization experiments and progressive motion studies — case study in preparation.',
    year: 2026,
    role: 'Creative Engineer',
    discipline: 'Interactive · Motion',
    status: 'coming-soon',
    featured: true,
    sortOrder: 4,
    tags: ['TypeScript', 'GSAP', 'Web Audio'],
    links: [],
    sections: [],
  },
];
