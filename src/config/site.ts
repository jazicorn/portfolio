/** The edition can launch ahead of the calendar year. Historical dates stay in the content. */
export const PORTFOLIO_YEAR = 2027;

/**
 * Core site-wide metadata and route path constants for jazicorn.dev.
 */
export const SITE_META = {
  title: 'jazicorn.dev',
  wordmark: 'J—A.',
  monogram: 'J—A',
  author: 'Jasmine Anderson',
  /** The handle the author publishes under; brand-led titles and structured data read it from here. */
  alias: 'Jazicorn',
  jobTitle: 'Software Engineer',
  titleSeparator: '—',
  description:
    'Jasmine Anderson (Jazicorn) is a software engineer building developer tools, backend platforms, and experiences for the web.',
  lang: 'en',
  ogLocale: 'en_US',
  origin: 'https://jazicorn.dev',
  copyrightYear: PORTFOLIO_YEAR,
} as const;

/** Document titles and breadcrumb labels shared across portfolio routes. */
export const PAGE_TITLES = {
  home: `${SITE_META.alias} ${SITE_META.titleSeparator} ${SITE_META.author}, ${SITE_META.jobTitle}`,
  work: 'Selected Work',
  about: `About ${SITE_META.author} (${SITE_META.alias})`,
  contact: `Contact ${SITE_META.author}`,
} as const;

export const SITE_HOSTNAME = new URL(SITE_META.origin).hostname;
export const CONTACT_INBOX = 'jazicorndev@gmail.com';
export const CONTACT_SENDER = `no-reply@${SITE_HOSTNAME}`;
type ContactMode = 'email' | 'form';

/** Keep public links, clipboard actions and the submission policy in sync. */
export function getSiteContact({ contactMode }: { readonly contactMode: ContactMode }) {
  const formEnabled = contactMode === 'form';
  return {
    formEnabled,
    email: formEnabled ? 'hello@jazicorn.dev' : CONTACT_INBOX,
    linkLabel: formEnabled ? 'OPEN CONTACT FORM ↗' : 'GET IN TOUCH ↗',
    location: 'United States',
    availability: `Open to select roles in ${PORTFOLIO_YEAR}`,
  } as const;
}

// Switch to 'form' and redeploy once Turnstile and email delivery are configured.
export const SITE_CONTACT = getSiteContact({ contactMode: 'email' });

/**
 * Local static asset paths for site chrome and Home page artwork extracted from Figma.
 */
export const SITE_ASSETS = {
  faviconIco: '/favicon.ico',
  favicon32: '/favicon-32x32.png',
  favicon16: '/favicon-16x16.png',
  favicon96: '/favicon-96x96.png',
  appleTouchIcon: '/apple-touch-icon.png',
  ogImage: '/images/og-cover.jpg',
  brandMark: '/images/brand-mark.webp',
  overlayPreview: '/images/mascot-preview-stride.webp',
  mascotStandingHero: '/images/mascot-standing-hero.webp',
  mascotSeatedCoding: '/images/mascot-seated-coding.webp',
  mascotPeekingFooter: '/images/mascot-peeking-footer.webp',
  mascotChromeHeadphones: '/images/mascot-chrome-headphones.webp',
  mascotPeaceSign: '/images/mascot-peace-sign.webp',
  mascotMidGrooveDance: '/images/mascot-mid-groove-dance.webp',
  mascotLookingMirror: '/images/mascot-looking-mirror.webp',
  mascotHandsInPockets: '/images/mascot-hands-in-pockets.webp',
  mascotChromeTumbler: '/images/mascot-chrome-tumbler.webp',
  mascotThinkingChin: '/images/mascot-thinking-chin.webp',
  mascotCheckingPhone: '/images/mascot-checking-phone.webp',
  heroMascotVideo: '/videos/hero-mascot-loop.mp4',
  heroMascotVideoWebm: '/videos/hero-mascot-loop.webm',
  mascotSeatedCodingVideo: '/videos/mascot/mascot-seated-coding.mp4',
  mascotSeatedCodingVideoWebm: '/videos/mascot/mascot-seated-coding.webm',
  mascotHandsInPocketsVideo: '/videos/mascot/mascot-hands-in-pockets.mp4',
  mascotHandsInPocketsVideoWebm: '/videos/mascot/mascot-hands-in-pockets.webm',
  mascotChromeHeadphonesVideo: '/videos/mascot/mascot-chrome-headphones.mp4',
  mascotChromeHeadphonesVideoWebm: '/videos/mascot/mascot-chrome-headphones.webm',
  mascotPeekingFooterVideo: '/videos/mascot/mascot-peeking-footer.mp4',
  mascotPeekingFooterVideoWebm: '/videos/mascot/mascot-peeking-footer.webm',
  mascotCheckingPhoneVideo: '/videos/mascot/mascot-checking-phone.mp4',
  mascotCheckingPhoneVideoWebm: '/videos/mascot/mascot-checking-phone.webm',
  mascotDanceVideo: '/videos/mascot/mascot-dance.mp4',
  mascotDanceVideoWebm: '/videos/mascot/mascot-dance.webm',
  accentLivePulse: '/icons/accent-live-pulse.svg',
  accentAstroidStar: '/icons/accent-astroid-star.svg',
  accentGeoSakura: '/icons/accent-geo-sakura.svg',
  accentApertureRing: '/icons/accent-aperture-ring.svg',
  accentApertureRingDark: '/icons/accent-aperture-ring-dark.svg',
  accentTokyoTwinStar: '/icons/accent-tokyo-twin-star.svg',
  accentEqMeter: '/icons/accent-eq-meter.svg',
  accentTerminal: '/icons/accent-terminal.svg',
  accentArrowNe: '/icons/accent-arrow-ne.svg',
  accentCornerTl: '/icons/accent-corner-tl.svg',
  accentCornerTr: '/icons/accent-corner-tr.svg',
  accentCornerBl: '/icons/accent-corner-bl.svg',
  accentCornerBr: '/icons/accent-corner-br.svg',
  sliderWaves: [
    '/icons/slider-wave-01.svg',
    '/icons/slider-wave-02.svg',
    '/icons/slider-wave-03.svg',
    '/icons/slider-wave-04.svg',
    '/icons/slider-wave-05.svg',
    '/icons/slider-wave-06.svg',
    '/icons/slider-wave-07.svg',
    '/icons/slider-wave-08.svg',
  ],
} as const;

/** The social card also appears as the lead figure in the portfolio case study. */
export const SITE_PREVIEW = {
  src: SITE_ASSETS.ogImage,
  alt: `${SITE_META.author}’s portfolio, ${SITE_META.title}, with a silver-clad unicorn on a black background`,
  width: 1200,
  height: 630,
} as const;

/** Named application routes used for links and canonical URL generation. */
export const ROUTES = {
  home: '/',
  work: '/work',
  about: '/about',
  contact: '/contact',
} as const;

export type AppRoutePath = (typeof ROUTES)[keyof typeof ROUTES];

// A cross-page CTA isn't current on its source page. TanStack hydrates
// hash-sensitive links as inactive even if the header already navigated.
export const DESTINATION_MATCH = { exact: true, includeHash: true } as const;

export interface NavItem {
  readonly label: string;
  readonly to: AppRoutePath;
}

export interface OverlayNavItem {
  readonly indexLabel: string;
  readonly figureLabel: string;
  readonly label: string;
  readonly previewCaption: string;
  readonly to: AppRoutePath;
}

export interface SocialLink {
  readonly label: string;
  readonly href: string;
}

/**
 * Primary top-bar navigation items matching the Figma header structure.
 */
export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Work', to: ROUTES.work },
  { label: 'Info', to: ROUTES.about },
  { label: 'Contact', to: ROUTES.contact },
];

/**
 * Indexed primary destinations displayed inside the full-screen navigation overlay.
 */
export const OVERLAY_NAV_ITEMS: readonly OverlayNavItem[] = [
  {
    indexLabel: 'A — 1',
    figureLabel: 'FIG. 01',
    label: PAGE_TITLES.work,
    previewCaption: 'WORK INDEX',
    to: ROUTES.work,
  },
  {
    indexLabel: 'A — 2',
    figureLabel: 'FIG. 02',
    label: 'Engineering Approach',
    previewCaption: 'INFO & CAPABILITIES',
    to: ROUTES.about,
  },
  {
    indexLabel: 'A — 3',
    figureLabel: 'FIG. 03',
    label: 'Contact & Direct',
    previewCaption: 'DIRECT INQUIRIES',
    to: ROUTES.contact,
  },
  {
    indexLabel: 'A — 4',
    figureLabel: 'FIG. 04',
    label: 'Return Home',
    previewCaption: 'JAZICORN.DEV',
    to: ROUTES.home,
  },
];

/**
 * Verified external channel links rendered in navigation and footer.
 */
export const SOCIAL_LINKS: readonly SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/jazicorn' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jasmine-anderson-dev/' },
];

/**
 * Builds the canonical route path for an individual project detail page.
 */
export function getProjectPath(slug: string): string {
  const normalizedSlug = slug.trim().toLowerCase();

  if (!normalizedSlug) {
    return ROUTES.work;
  }

  return `${ROUTES.work}/${encodeURIComponent(normalizedSlug)}`;
}
