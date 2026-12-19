import type { ProjectEntry } from './types';

/**
 * Temporary Figma visual preview entries for Selected Works (A — 1 through A — 4).
 * Replace with verified case studies prior to production launch.
 */
export const FEATURED_PREVIEW_PROJECTS: readonly ProjectEntry[] = [
  {
    slug: 'vero-archive',
    title: 'Vero Archive',
    summary:
      'Spatial interface systems and real-time WebGL graph tooling built for high-density creative datasets.',
    year: 2026,
    role: 'Lead Design Engineer',
    discipline: 'Systems · Spatial UI · WebGL',
    status: 'published',
    featured: true,
    sortOrder: 1,
    tags: ['TypeScript', 'Three.js', 'GLSL', 'Cloudflare'],
    links: [
      { label: 'Live Site', href: 'https://vero.example', kind: 'live' },
      { label: 'GitHub', href: 'https://github.example/jazicorn/vero-archive', kind: 'repository' },
    ],
    sections: [
      {
        eyebrow: 'CONTEXT  //  PROBLEM & APPROACH',
        heading: 'Designing clarity inside dense spatial data.',
        accentWord: 'data.',
        paragraphs: [
          'Creative archives break down once collections pass a few thousand entries—flat tables flatten visual relationships, while naive canvas views sacrifice keyboard navigation and legibility.',
          'Vero Archive pairs an instanced WebGL viewport with a synchronized semantic DOM overlay so researchers can scrub 12,000+ indexed nodes at 60fps while preserving instant keyboard filtering and reduced-motion parity.',
        ],
      },
    ],
    architecture: {
      subtitle: 'RENDER PIPELINE  ·  SUB-16MS BUDGET',
      stages: [
        {
          label: 'STAGE 01',
          title: 'DOM / Lenis Input',
          description: 'Pointer and wheel deltas normalized with zero layout thrash.',
        },
        {
          label: 'STAGE 02',
          title: 'Typed State Engine',
          description: 'Spatial quadtree indexing with deterministic off-thread culling.',
        },
        {
          label: 'STAGE 03',
          title: 'Instanced GLSL',
          description: 'Single instanced draw call rendering 12k+ anti-aliased SDF nodes.',
        },
        {
          label: 'STAGE 04',
          title: '60fps Composite',
          description: 'Progressive static interactive fallback under reduced motion.',
        },
      ],
      highlights: [
        {
          title: 'Zero-Copy Buffers',
          description:
            'Float32 typed arrays stream directly to GPU attributes without GC stalls during rapid filter scrubs.',
        },
        {
          title: 'Keyboard-First Nav',
          description:
            'Every WebGL node mirrors a semantic DOM anchor so screen readers and keyboard shortcuts stay first-class.',
        },
        {
          title: 'Reduced Motion Parity',
          description:
            'When prefers-reduced-motion is active, the scene settles cleanly into an instant static interactive layout.',
        },
      ],
    },
    gallery: [
      {
        id: 'vero-fig-02',
        label: 'FIG. 02  //  COMMAND & INSPECTOR FLOW',
        caption:
          'FIG. 02 — Keyboard-first command inspector synchronized with the spatial viewport.',
        tone: 'light',
      },
      {
        id: 'vero-fig-03',
        label: 'FIG. 03  //  GLSL SHADER PASS',
        caption: 'FIG. 03 — Custom SDF anti-aliased edge shader pass.',
        tone: 'dark',
      },
    ],
    outcomes: [
      {
        category: 'PERFORMANCE',
        title: 'Locked 60fps across desktop & mobile',
        detail:
          'Lazy-loaded WebGL runtime keeps the initial bundle under 48 KB gzipped with sub-16ms frame budgets.',
      },
      {
        category: 'ACCESSIBILITY',
        title: 'Full keyboard & screen-reader parity',
        detail:
          'Semantic DOM overlay tracks active WebGL focus states with an instant static fallback under reduced motion.',
      },
      {
        category: 'ARCHITECTURE',
        title: 'Modular data-driven scene graph',
        detail:
          'Decoupled pure TypeScript layout engine lets new collections ship via JSON without touching shader code.',
      },
    ],
  },
  {
    slug: 'kuro-studio',
    title: 'Kuro Studio',
    summary:
      'Monochrome editorial design system and edge-rendered showcase platform for an architectural practice.',
    year: 2025,
    role: 'Senior Design Engineer',
    discipline: 'Design Systems · Editorial Web',
    status: 'published',
    featured: true,
    sortOrder: 2,
    tags: ['React', 'TypeScript', 'CSS Modules', 'Cloudflare'],
    links: [
      { label: 'Live Site', href: 'https://kuro.example', kind: 'live' },
      { label: 'GitHub', href: 'https://github.example/jazicorn/kuro-studio', kind: 'repository' },
    ],
    sections: [
      {
        eyebrow: 'CONTEXT  //  SYSTEM DIRECTION',
        heading: 'Sharp typography built for calm editorial pacing.',
        accentWord: 'calm',
        paragraphs: [
          'Kuro Studio needed a fast, zero-runtime stylesheet architecture capable of framing high-resolution architectural studies without heavy client JavaScript.',
          'Built with layered CSS tokens, fluid typographic scales, and static edge prerendering so every case page renders instantaneously across global regions.',
        ],
      },
    ],
    architecture: {
      subtitle: 'EDGE DELIVERY  ·  ZERO-RUNTIME CSS',
      stages: [
        {
          label: 'STAGE 01',
          title: 'Token Compiler',
          description: 'Figma color and type tokens compiled into layered CSS custom properties.',
        },
        {
          label: 'STAGE 02',
          title: 'Static Prerender',
          description: 'Build-time route generation emits complete HTML for every monograph.',
        },
        {
          label: 'STAGE 03',
          title: 'Responsive Plates',
          description: 'Aspect-locked WebP plates prevent layout shift across breakpoints.',
        },
      ],
      highlights: [
        {
          title: 'Strict WCAG AA Ground',
          description: 'Every monochrome pairing verified programmatically for 4.5:1+ contrast.',
        },
        {
          title: 'Edge Static Cache',
          description: 'Zero-compute edge delivery serves full case studies in under 40ms TTFB.',
        },
        {
          title: 'Fluid Type Scale',
          description: 'Optical-sized display headlines scale cleanly from 390px to 1920px.',
        },
      ],
    },
    gallery: [
      {
        id: 'kuro-fig-02',
        label: 'FIG. 02  //  MONOLITH GRID SPECIMEN',
        caption: 'FIG. 02 — Proportional column study framing architectural photography plates.',
        tone: 'light',
      },
      {
        id: 'kuro-fig-03',
        label: 'FIG. 03  //  DARK INDEX OVERLAY',
        caption: 'FIG. 03 — High-contrast monochrome index drawer with keyboard focus trapping.',
        tone: 'dark',
      },
    ],
    outcomes: [
      {
        category: 'DELIVERY',
        title: 'Zero-compute static edge pages',
        detail:
          'Build-time prerendering serves every portfolio entry directly from edge caches with immutable asset headers.',
      },
      {
        category: 'SYSTEMS',
        title: 'Tokenized monochrome scale',
        detail:
          'Strict WCAG 2.2 AA contrast pairings codified directly into CSS custom properties.',
      },
    ],
  },
  {
    slug: 'sora-wavefield',
    title: 'Sora Wavefield',
    summary:
      'Interactive GLSL acoustic wavefield instrument with procedural contour shaders and smooth scroll scrubbing.',
    year: 2025,
    role: 'Creative Technologist',
    discipline: 'GLSL · WebGL · Interactive Audio',
    status: 'published',
    featured: true,
    sortOrder: 3,
    tags: ['TypeScript', 'GLSL', 'WebGL', 'Three.js'],
    links: [
      { label: 'Live Site', href: 'https://sora.example', kind: 'live' },
      {
        label: 'GitHub',
        href: 'https://github.example/jazicorn/sora-wavefield',
        kind: 'repository',
      },
    ],
    sections: [
      {
        eyebrow: 'CONTEXT  //  GENERATIVE CONTOURS',
        heading: 'Turning harmonic drift into tactile geometry.',
        accentWord: 'tactile',
        paragraphs: [
          'Sora Wavefield explores how minimal monochrome linework can express real-time frequency modulation without noisy particle effects or heavy post-processing.',
          'Each wave contour evaluates analytically in a single fragment pass so mobile GPUs stay cool while preserving crisp anti-aliased strokes.',
        ],
      },
    ],
    architecture: {
      subtitle: 'ANALYTIC GLSL  ·  SINGLE DRAW CALL',
      stages: [
        {
          label: 'STAGE 01',
          title: 'Pointer & Audio Bus',
          description: 'Normalized pointer inertia blended with harmonic oscillator envelopes.',
        },
        {
          label: 'STAGE 02',
          title: 'Uniform Ring Buffer',
          description: 'Zero-allocation uniform updates streamed once per frame.',
        },
        {
          label: 'STAGE 03',
          title: 'SDF Contour Pass',
          description:
            'Eight layered analytic wave contours rendered with screen-space derivatives.',
        },
      ],
      highlights: [
        {
          title: 'Sub-Pixel Anti-Aliasing',
          description: 'Uses fwidth() screen-space derivatives for razor-sharp hairline waves.',
        },
        {
          title: 'Demand Frameloop',
          description:
            'Halts GPU rendering immediately when paused, hidden, or scrolled offscreen.',
        },
        {
          title: 'Static SVG Parity',
          description: 'Serves pre-baked vector contours automatically under reduced motion.',
        },
      ],
    },
    gallery: [
      {
        id: 'sora-fig-02',
        label: 'FIG. 02  //  WAVEFORM PARAMETER HUD',
        caption: 'FIG. 02 — Keyboard-operable frequency and damping scrub controls.',
        tone: 'light',
      },
      {
        id: 'sora-fig-03',
        label: 'FIG. 03  //  CONTOUR FRAGMENT PASS',
        caption: 'FIG. 03 — Eight-band harmonic wavefield rendered in a single GLSL pass.',
        tone: 'dark',
      },
    ],
    outcomes: [
      {
        category: 'RENDERING',
        title: 'Under 2ms GPU frame time',
        detail:
          'Single fullscreen analytic quad eliminates vertex overhead and scales cleanly to 4K displays.',
      },
      {
        category: 'RESILIENCE',
        title: 'Graceful static SVG fallback',
        detail:
          'Visitors without WebGL 2 or with reduced motion see crisp vector wave contours immediately.',
      },
    ],
  },
  {
    slug: 'solis-workspace',
    title: 'Solis Workspace',
    summary:
      'Full-stack collaborative workspace and command inspector designed for distributed engineering teams.',
    year: 2024,
    role: 'Full-Stack Design Engineer',
    discipline: 'Full-Stack Tooling · Product UI',
    status: 'published',
    featured: true,
    sortOrder: 4,
    tags: ['TypeScript', 'React', 'Cloudflare', 'Node'],
    links: [
      { label: 'Live Site', href: 'https://solis.example', kind: 'live' },
      {
        label: 'GitHub',
        href: 'https://github.example/jazicorn/solis-workspace',
        kind: 'repository',
      },
    ],
    sections: [
      {
        eyebrow: 'CONTEXT  //  WORKSPACE ARCHITECTURE',
        heading: 'Fast command flows without interface clutter.',
        accentWord: 'clutter.',
        paragraphs: [
          'Engineering teams lose focus switching across fragmented issue trackers, deploy logs, and architecture notes.',
          'Solis Workspace unifies document editing, status telemetry, and keyboard command navigation into a monochrome two-pane shell backed by deterministic state sync.',
        ],
      },
    ],
    architecture: {
      subtitle: 'LOCAL-FIRST SYNC  ·  EDGE STATE',
      stages: [
        {
          label: 'STAGE 01',
          title: 'Command Palette',
          description: 'Sub-10ms fuzzy indexing across workspace documents and actions.',
        },
        {
          label: 'STAGE 02',
          title: 'Typed Mutation Queue',
          description: 'Optimistic local transitions validated against strict TypeScript schemas.',
        },
        {
          label: 'STAGE 03',
          title: 'Edge Workers Sync',
          description: 'Low-latency persistence and conflict-free snapshots at the edge.',
        },
      ],
      highlights: [
        {
          title: 'Keyboard Parity',
          description: 'Every split pane, filter, and modal action is operable without a pointer.',
        },
        {
          title: 'Strict Schema Guard',
          description: 'End-to-end typed payloads eliminate runtime serialization mismatches.',
        },
        {
          title: 'Lean Client Bundle',
          description: 'Lazy-loaded inspectors keep initial workspace hydration fast.',
        },
      ],
    },
    gallery: [
      {
        id: 'solis-fig-02',
        label: 'FIG. 02  //  TWO-PANE WORKSPACE SHELL',
        caption: 'FIG. 02 — Monochrome sidebar navigation paired with focus-mode document canvas.',
        tone: 'light',
      },
      {
        id: 'solis-fig-03',
        label: 'FIG. 03  //  LIVE DEPLOY TELEMETRY',
        caption: 'FIG. 03 — Dark-surface edge log inspector with keyboard filter shortcuts.',
        tone: 'dark',
      },
    ],
    outcomes: [
      {
        category: 'USABILITY',
        title: 'Sub-100ms command response',
        detail:
          'Client-side indexed filtering keeps keyboard navigation instantaneous across large workspaces.',
      },
      {
        category: 'RELIABILITY',
        title: 'Zero silent schema regressions',
        detail:
          'Shared validation contracts catch malformed payloads at build time and API boundaries.',
      },
    ],
  },
];
