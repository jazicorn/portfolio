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
      'Personal portfolio built as a small production system: prerendered TanStack Start routes on Cloudflare Workers, validated content, WCAG 2.2 AA tokens, and a fail-closed contact boundary.',
    year: 2026,
    role: 'Design & Software Engineer',
    discipline: 'Edge Architecture · Design Systems · Accessibility',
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
        'FIG. 01 — Prerendered editorial architecture with monochrome surfaces, pastel route washes, and Option B mascot identity.',
      tone: 'dark',
      src: SITE_ASSETS.ogImage,
      alt: 'jazicorn.dev monochrome editorial portfolio preview with Option B mascot',
      width: 1200,
      height: 630,
    },
    sections: [
      {
        eyebrow: 'CONTEXT  //  CONSTRAINTS & APPROACH',
        heading: 'A portfolio treated as a production system.',
        accentWord: 'production system.',
        paragraphs: [
          'Most portfolios sit at one extreme: a heavy client-side bundle, or a template with no system behind it. jazicorn.dev treats a personal site as a small production platform—typed content validated at build time, prerendered routes, immutable edge assets, and a contact path that fails closed.',
          'The visual layer follows the same constraints: WCAG 2.2 AA token pairs, sharp 0px geometry, and opt-in GSAP + Lenis motion that falls back to static renders under reduced motion. The craft is the output; the constraints are the method.',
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
          description:
            'Static HTML and sitemap.xml from the same typed catalog, alongside 720p WebM/MP4 video and WebP artwork.',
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
          description:
            'Server-side Turnstile siteverify gates Cloudflare Email Sending; missing secrets fail closed instead of sending.',
        },
      ],
      highlights: [
        {
          title: 'Validated Content Pipeline',
          description:
            'Project and profile catalogs are typed and unit-tested, so publishing a case study cannot silently ship an unsafe link or a missing field.',
        },
        {
          title: 'WCAG 2.2 AA Token System',
          description:
            'Every light canvas, pastel wash, and obsidian surface pairing is luminance-verified in Vanilla CSS Modules with zero runtime styling dependency.',
        },
        {
          title: 'Fail-Closed Server Boundary',
          description:
            'The contact server function validates payloads, honeypots, and canonical Turnstile action and hostname checks before touching the Workers EMAIL binding.',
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
        category: 'PERFORMANCE BUDGET',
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
    slug: 'coming-soon-02',
    title: 'Coming Soon',
    summary: 'Next case study in preparation — project details will be published here soon.',
    year: 2026,
    role: 'In Preparation',
    status: 'coming-soon',
    featured: true,
    sortOrder: 2,
    tags: [],
    links: [],
    sections: [],
  },
  {
    slug: 'coming-soon-03',
    title: 'Coming Soon',
    summary: 'Next case study in preparation — project details will be published here soon.',
    year: 2026,
    role: 'In Preparation',
    status: 'coming-soon',
    featured: true,
    sortOrder: 3,
    tags: [],
    links: [],
    sections: [],
  },
  {
    slug: 'coming-soon-04',
    title: 'Coming Soon',
    summary: 'Next case study in preparation — project details will be published here soon.',
    year: 2026,
    role: 'In Preparation',
    status: 'coming-soon',
    featured: true,
    sortOrder: 4,
    tags: [],
    links: [],
    sections: [],
  },
];
