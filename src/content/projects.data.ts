import type { ProjectEntry } from './types';

/**
 * Temporary Figma visual preview project catalog for local layout review.
 * Replace with verified case studies prior to production launch.
 */
export const PROJECTS: readonly ProjectEntry[] = [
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
          'Creative archives often break down once collections pass a few thousand entries—flat tables flatten visual relationships, while naive canvas views sacrifice keyboard navigation and legibility.',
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
    slug: 'nori-audio-engine',
    title: 'Nori Audio Engine',
    summary:
      'Browser-native modular audio synthesizer with real-time GLSL wavefield visualizations and keyboard scrubbing.',
    year: 2025,
    role: 'Lead Engineer',
    discipline: 'WebAudio · GLSL · Interactive',
    status: 'published',
    featured: true,
    sortOrder: 3,
    tags: ['TypeScript', 'GLSL', 'WebAudio', 'WebGL'],
    links: [{ label: 'Live Site', href: 'https://nori.example', kind: 'live' }],
    sections: [
      {
        eyebrow: 'CONTEXT  //  AUDIO & VISUAL SYNC',
        heading: 'Low-latency sound paired with tactile waveforms.',
        accentWord: 'tactile',
        paragraphs: [
          'Nori Audio Engine runs DSP synthesis inside AudioWorklet threads while streaming FFT spectra into a lightweight custom GLSL wavefield renderer.',
          'Every parameter exposes keyboard-operable controls and deterministic preset serialization.',
        ],
      },
    ],
  },
  {
    slug: 'koto-design-kit',
    title: 'Koto Design Kit',
    summary:
      'Multi-brand token pipeline and accessible React primitive library engineered for strict type safety.',
    year: 2024,
    role: 'Design Systems Engineer',
    discipline: 'Design Systems · Tooling',
    status: 'published',
    featured: true,
    sortOrder: 4,
    tags: ['TypeScript', 'React', 'Design Systems', 'Figma'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.example/jazicorn/koto-design-kit',
        kind: 'repository',
      },
    ],
    sections: [
      {
        eyebrow: 'CONTEXT  //  TOKEN PIPELINE',
        heading: 'Bridging Figma variables and production CSS cleanly.',
        accentWord: 'cleanly.',
        paragraphs: [
          'Koto Design Kit automates token validation, WCAG contrast checks, and CSS custom property generation directly from versioned JSON design tokens.',
        ],
      },
    ],
  },
  {
    slug: 'aether-cli',
    title: 'Aether CLI',
    summary:
      'Fast command-line scaffolding and asset verification toolkit for edge-deployed web applications.',
    year: 2024,
    role: 'Creator & Maintainer',
    discipline: 'Developer Tooling · CLI',
    status: 'published',
    featured: false,
    sortOrder: 5,
    tags: ['TypeScript', 'Node', 'Cloudflare'],
    links: [
      { label: 'GitHub', href: 'https://github.example/jazicorn/aether-cli', kind: 'repository' },
    ],
    sections: [
      {
        eyebrow: 'CONTEXT  //  DEVELOPER EXPERIENCE',
        heading: 'Deterministic checks before a single deploy runs.',
        accentWord: 'deploy',
        paragraphs: [
          'Aether CLI validates route manifests, cache headers, and static asset budgets locally in milliseconds.',
        ],
      },
    ],
  },
];
