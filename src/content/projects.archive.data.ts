import type { ProjectEntry } from './types';

/**
 * Temporary Figma visual preview entries for the Archive ledger & Archive Slider.
 * Replace with verified case studies prior to production launch.
 */
export const ARCHIVE_PREVIEW_PROJECTS: readonly ProjectEntry[] = [
  {
    slug: 'aether-cli',
    title: 'Aether CLI',
    summary:
      'Fast command-line scaffolding and asset verification toolkit for edge-deployed web applications.',
    year: 2026,
    role: 'Creator & Maintainer',
    discipline: 'CLI · Developer Tooling',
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
          'Aether CLI validates route manifests, cache headers, and static asset budgets locally in milliseconds so edge deployments stay predictable.',
        ],
      },
    ],
    architecture: {
      subtitle: 'STATIC VERIFIER  ·  ZERO DAEMONS',
      stages: [
        {
          label: 'STAGE 01',
          title: 'Manifest Scanner',
          description: 'Parses route tables and static asset budgets in parallel.',
        },
        {
          label: 'STAGE 02',
          title: 'Rule Engine',
          description: 'Checks cache headers, broken links, and bundle limits deterministically.',
        },
        {
          label: 'STAGE 03',
          title: 'CI Reporter',
          description: 'Outputs machine-readable diagnostics with zero external runtime deps.',
        },
      ],
      highlights: [
        {
          title: 'Millisecond Feedback',
          description: 'Runs complete pre-deploy verification in under 200ms locally.',
        },
        {
          title: 'Composable Checks',
          description: 'Pure validation modules reuse identically in CLI and CI workflows.',
        },
      ],
    },
    gallery: [
      {
        id: 'aether-fig-02',
        label: 'FIG. 02  //  DIAGNOSTIC OUTPUT',
        caption: 'FIG. 02 — Structured terminal table reporting route budgets and header rules.',
        tone: 'dark',
      },
    ],
    outcomes: [
      {
        category: 'RELIABILITY',
        title: 'Caught header & asset regressions pre-merge',
        detail:
          'Automated static verification replaced manual checklist reviews across edge projects.',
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
    discipline: 'WebGL · Systems · WebAudio',
    status: 'published',
    featured: false,
    sortOrder: 6,
    tags: ['TypeScript', 'GLSL', 'WebAudio', 'WebGL'],
    links: [
      { label: 'Live Site', href: 'https://nori.example', kind: 'live' },
      { label: 'GitHub', href: 'https://github.example/jazicorn/nori-audio', kind: 'repository' },
    ],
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
    architecture: {
      subtitle: 'AUDIOWORKLET DSP  ·  GLSL WAVEFIELD',
      stages: [
        {
          label: 'STAGE 01',
          title: 'AudioWorklet Graph',
          description: 'Sample-accurate oscillators and filters off the main UI thread.',
        },
        {
          label: 'STAGE 02',
          title: 'FFT Ring Buffer',
          description: 'Lock-free spectral snapshots bridged to the animation loop.',
        },
        {
          label: 'STAGE 03',
          title: 'Wavefield Renderer',
          description: 'Smooth 60fps monochrome contour visualization with drag scrub.',
        },
      ],
      highlights: [
        {
          title: 'Glitch-Free Synthesis',
          description: 'Dedicated audio thread prevents DOM interactions from causing dropouts.',
        },
        {
          title: 'Shareable JSON Patches',
          description:
            'Deterministic patch serialization makes saving and sharing presets instant.',
        },
      ],
    },
    gallery: [
      {
        id: 'nori-fig-02',
        label: 'FIG. 02  //  PATCH MATRIX',
        caption:
          'FIG. 02 — Keyboard-navigable routing matrix for oscillators and filter envelopes.',
        tone: 'light',
      },
      {
        id: 'nori-fig-03',
        label: 'FIG. 03  //  SPECTRAL WAVEFIELD',
        caption: 'FIG. 03 — Real-time GLSL wavefield synchronized with FFT bins.',
        tone: 'dark',
      },
    ],
    outcomes: [
      {
        category: 'LATENCY',
        title: 'Sub-10ms audio parameter response',
        detail:
          'AudioWorklet parameter automation keeps live keyboard scrubbing crisp and artifact-free.',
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
    discipline: 'Design Systems · UI Primitives',
    status: 'published',
    featured: false,
    sortOrder: 7,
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
    architecture: {
      subtitle: 'TOKEN COMPILER  ·  ACCESSIBLE PRIMITIVES',
      stages: [
        {
          label: 'STAGE 01',
          title: 'Figma Variable Sync',
          description: 'Exports color, spacing, and typography tokens into typed JSON.',
        },
        {
          label: 'STAGE 02',
          title: 'WCAG Contrast Gate',
          description: 'Verifies every foreground/background pair against 4.5:1 AA contrast.',
        },
        {
          label: 'STAGE 03',
          title: 'CSS Layer Output',
          description: 'Emits zero-runtime stylesheets and strict TypeScript token unions.',
        },
      ],
      highlights: [
        {
          title: 'Zero Runtime Overhead',
          description: 'Pure CSS custom properties keep component styling fast and SSR-safe.',
        },
        {
          title: 'Built-In Keyboard A11y',
          description: 'Dialogs, disclosures, and tabs ship with verified focus management.',
        },
      ],
    },
    gallery: [
      {
        id: 'koto-fig-02',
        label: 'FIG. 02  //  TOKEN MATRIX',
        caption: 'FIG. 02 — Automated contrast audit table covering light and dark surfaces.',
        tone: 'light',
      },
    ],
    outcomes: [
      {
        category: 'QUALITY',
        title: '100% AA contrast coverage across tokens',
        detail: 'Automated relative-luminance checks eliminated manual color-contrast regressions.',
      },
    ],
  },
  {
    slug: 'hana-grid-studio',
    title: 'Hana Grid Studio',
    summary:
      'Editorial layout sandbox and generative grid system for experimenting with Swiss-Japanese publication proportions.',
    year: 2024,
    role: 'Creative Developer',
    discipline: 'Web · Creative Coding · Grid Systems',
    status: 'published',
    featured: false,
    sortOrder: 8,
    tags: ['TypeScript', 'CSS Modules', 'Canvas'],
    links: [
      { label: 'Live Site', href: 'https://hana.example', kind: 'live' },
      {
        label: 'GitHub',
        href: 'https://github.example/jazicorn/hana-grid-studio',
        kind: 'repository',
      },
    ],
    sections: [
      {
        eyebrow: 'CONTEXT  //  EDITORIAL PROPORTIONS',
        heading: 'Exploring modular grids with immediate visual feedback.',
        accentWord: 'visual',
        paragraphs: [
          'Hana Grid Studio lets designers test asymmetric 12-column proportions, baseline scales, and shoji divider masks directly in the browser with exportable CSS Grid definitions.',
        ],
      },
    ],
    architecture: {
      subtitle: 'CSS GRID ENGINE  ·  LIVE SPECIMEN',
      stages: [
        {
          label: 'STAGE 01',
          title: 'Proportion Model',
          description: 'Pure TypeScript grid math calculating gutters, ratios, and tracks.',
        },
        {
          label: 'STAGE 02',
          title: 'Interactive Canvas',
          description: 'Real-time overlay guides toggleable via single-key shortcuts.',
        },
        {
          label: 'STAGE 03',
          title: 'CSS Export',
          description: 'Generates clean, copyable modern CSS Grid & custom property snippets.',
        },
      ],
      highlights: [
        {
          title: 'Responsive Breakpoint Preview',
          description: 'Inspect 390px, 768px, 1440px, and 1920px frames side by side.',
        },
        {
          title: 'Print-Inspired Restraint',
          description: 'Hairline rules and sharp 0px cells keep focus on hierarchy.',
        },
      ],
    },
    gallery: [
      {
        id: 'hana-fig-02',
        label: 'FIG. 02  //  SHOJI PROPORTION OVERLAY',
        caption: 'FIG. 02 — Asymmetric grid proportion rules synced with responsive gutters.',
        tone: 'light',
      },
    ],
    outcomes: [
      {
        category: 'WORKFLOW',
        title: 'Faster editorial grid prototyping',
        detail:
          'Reduced layout iteration cycles by exporting verified CSS Grid rules directly from interactive studies.',
      },
    ],
  },
];
