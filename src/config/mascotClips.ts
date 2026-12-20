import { SITE_ASSETS } from './site';

export type MascotClipId =
  | 'seatedCoding'
  | 'chromeHeadphones'
  | 'handsInPockets'
  | 'peekingFooter'
  | 'checkingPhone'
  | 'dance';

export interface MascotClipMedia {
  readonly mp4Src: string;
  readonly webmSrc: string;
  readonly posterSrc: string;
  readonly alt: string;
  readonly stageLabel: string;
}

/**
 * Single source of truth for all optimized 480x480 looping Option B mascot clips
 * paired with their static WebP posters and accessible labels.
 */
export const MASCOT_CLIPS: Readonly<Record<MascotClipId, MascotClipMedia>> = {
  seatedCoding: {
    mp4Src: SITE_ASSETS.mascotSeatedCodingVideo,
    webmSrc: SITE_ASSETS.mascotSeatedCodingVideoWebm,
    posterSrc: SITE_ASSETS.mascotSeatedCoding,
    alt: 'Jazicorn Option B vinyl mascot seated cross-legged coding on a silver laptop',
    stageLabel: 'Animated Jazicorn mascot seated with a laptop',
  },
  chromeHeadphones: {
    mp4Src: SITE_ASSETS.mascotChromeHeadphonesVideo,
    webmSrc: SITE_ASSETS.mascotChromeHeadphonesVideoWebm,
    posterSrc: SITE_ASSETS.mascotChromeHeadphones,
    alt: 'Jazicorn Option B vinyl mascot wearing chrome headphones',
    stageLabel: 'Animated Jazicorn mascot wearing chrome headphones',
  },
  handsInPockets: {
    mp4Src: SITE_ASSETS.mascotHandsInPocketsVideo,
    webmSrc: SITE_ASSETS.mascotHandsInPocketsVideoWebm,
    posterSrc: SITE_ASSETS.mascotHandsInPockets,
    alt: 'Jazicorn Option B vinyl mascot standing with hands in pockets',
    stageLabel: 'Animated Jazicorn mascot standing with hands in pockets',
  },
  peekingFooter: {
    mp4Src: SITE_ASSETS.mascotPeekingFooterVideo,
    webmSrc: SITE_ASSETS.mascotPeekingFooterVideoWebm,
    posterSrc: SITE_ASSETS.mascotPeekingFooter,
    alt: 'Jazicorn Option B vinyl mascot peeking over the bottom edge',
    stageLabel: 'Animated Jazicorn mascot peeking over the bottom edge',
  },
  checkingPhone: {
    mp4Src: SITE_ASSETS.mascotCheckingPhoneVideo,
    webmSrc: SITE_ASSETS.mascotCheckingPhoneVideoWebm,
    posterSrc: SITE_ASSETS.mascotCheckingPhone,
    alt: 'Jazicorn Option B vinyl mascot checking a silver phone',
    stageLabel: 'Animated Jazicorn mascot checking a silver phone',
  },
  dance: {
    mp4Src: SITE_ASSETS.mascotDanceVideo,
    webmSrc: SITE_ASSETS.mascotDanceVideoWebm,
    posterSrc: SITE_ASSETS.mascotMidGrooveDance,
    alt: 'Jazicorn Option B vinyl mascot celebrating mid-groove',
    stageLabel: 'Animated Jazicorn mascot celebrating mid-groove',
  },
};
