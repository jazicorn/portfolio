import { PORTFOLIO_YEAR, SITE_ASSETS, SITE_META } from '../config/site';
import type { ProjectEntry } from './types';

const UPCOMING_PROJECT = {
  title: 'Coming Soon',
  summary: 'I’m writing up the decisions behind this project.',
  year: PORTFOLIO_YEAR,
  role: 'In Preparation',
  status: 'coming-soon',
  featured: true,
  tags: [],
  links: [],
  sections: [],
} as const;

/**
 * Selected Works catalog (Slots A — 1 through A — 4).
 * `jazicorn-dev` is live and navigable; remaining slots stay marked `coming-soon`
 * until their real case studies are ready to publish.
 */
export const FEATURED_PREVIEW_PROJECTS: readonly ProjectEntry[] = [
  {
    slug: 'jazicorn-dev',
    title: SITE_META.title,
    summary:
      'My portfolio features an animated unicorn and interactive 3D models. You can read every case study even if neither loads.',
    year: PORTFOLIO_YEAR,
    role: 'Designer & Software Engineer',
    discipline: 'Edge Architecture · Design Systems · Accessibility',
    status: 'published',
    featured: true,
    sortOrder: 1,
    tags: ['TypeScript', 'React', 'TanStack Start', 'Cloudflare Workers'],
    links: [
      { label: 'Live Site', href: SITE_META.origin, kind: 'live' },
      { label: 'GitHub', href: 'https://github.com/jazicorn/portfolio', kind: 'repository' },
    ],
    heroMedia: {
      id: 'jazicorn-fig-01',
      label: 'FIG. 01  //  PORTFOLIO PREVIEW',
      caption: 'The preview that travels with the link when someone shares my portfolio.',
      tone: 'dark',
      src: SITE_ASSETS.ogImage,
      alt: `${SITE_META.author}’s portfolio, ${SITE_META.title}, with a silver-clad unicorn on a black background`,
      width: 1200,
      height: 630,
    },
    sections: [
      {
        eyebrow: 'CONTEXT  //  CONSTRAINTS & APPROACH',
        heading: 'What if the unicorn never loads?',
        paragraphs: [
          'I wanted Jazicorn to be the first thing you see here. But if you’re on a slow connection and just want to read a case study or find my email, you shouldn’t have to wait for a video.',
          'So I built the page in layers. TanStack Start turns the writing and links into HTML at build time. A still image stands in for each video. If you prefer reduced motion, that image stays put. If your browser can’t render the 3D stack below, you can still read every layer.',
        ],
      },
    ],
    architecture: {
      subtitle: 'FROM SOURCE CODE TO YOUR BROWSER',
      stages: [
        {
          label: 'STAGE 01',
          title: 'Vite+ & TanStack Start',
          description:
            'I define routes in TypeScript so a broken link between pages can surface while I’m writing code.',
        },
        {
          label: 'STAGE 02',
          title: 'Prerendered Pages',
          description:
            'The same project catalog tells the build which case studies to render and which URLs to include in the sitemap.',
        },
        {
          label: 'STAGE 03',
          title: 'Cloudflare Workers',
          description:
            'Cloudflare serves the finished HTML and lets browsers reuse versioned assets on the next visit.',
        },
        {
          label: 'STAGE 04',
          title: 'Contact Form',
          description:
            'When you send a message, a server function checks the form fields and verifies the Turnstile token before sending email.',
        },
      ],
      highlights: [
        {
          title: 'One project, several views',
          description:
            'I edit a project once. The home page, work index, and case study all pick up the same title, year, and summary.',
        },
        {
          title: 'Readable labels on pastels',
          description:
            'I checked text and background colors in pairs against WCAG 2.2 AA contrast requirements, including the small labels on pastel backgrounds.',
        },
        {
          title: 'A second way to reach me',
          description:
            'If verification is unavailable, the form stops before sending. My email address is right beside it so you can still get in touch.',
        },
      ],
    },
    gallery: [
      {
        id: 'jazicorn-fig-02',
        label: 'FIG. 02  //  MEET JAZICORN',
        caption:
          'FIG. 02 — The still portrait that greets you on the home page before Jazicorn starts moving.',
        tone: 'light',
        src: SITE_ASSETS.mascotStandingHero,
        alt: 'Jazicorn, a unicorn with a pastel mane and a silver horn, wearing a matching silver jacket and sneakers',
        width: 640,
        height: 640,
      },
      {
        id: 'jazicorn-fig-03',
        label: 'FIG. 03  //  AT THE KEYBOARD',
        caption: 'FIG. 03 — A quieter moment with Jazicorn beside the tools I’m working on.',
        tone: 'dark',
        src: SITE_ASSETS.mascotSeatedCoding,
        alt: 'Jazicorn sitting cross-legged with a silver laptop',
        width: 512,
        height: 512,
      },
    ],
    outcomes: [
      {
        category: 'PERFORMANCE BUDGET',
        title: 'A 23 KB portrait while the video loads',
        detail:
          'The home page starts with a WebP portrait. I encoded the 47.7-second animation as a 2.9 MB WebM with a 5.4 MB MP4 fallback.',
      },
      {
        category: 'ACCESSIBILITY',
        title: 'A way in and out with the keyboard',
        detail:
          'Tab stays inside the menu or project slider while it’s open. Pressing Escape closes it and returns focus to where you started.',
      },
      {
        category: 'TESTING',
        title: 'An intro you can skip before React loads',
        detail:
          'I tested the opening curtain without React. Escape dismisses it immediately, and a timer clears it if the rest of the site never starts.',
      },
    ],
  },
  {
    ...UPCOMING_PROJECT,
    slug: 'coming-soon-02',
    sortOrder: 2,
  },
  {
    ...UPCOMING_PROJECT,
    slug: 'coming-soon-03',
    sortOrder: 3,
  },
  {
    ...UPCOMING_PROJECT,
    slug: 'coming-soon-04',
    sortOrder: 4,
  },
];
