import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it, vi } from 'vite-plus/test';
import { SITE_ASSETS } from '../../config/site';
import { HeroMascotVideoStage } from './HeroMascotVideoStage';

it('keeps the poster available without requesting autoplay or preloading a paused clip', () => {
  const html = renderToStaticMarkup(
    createElement(HeroMascotVideoStage, {
      isPlaying: false,
      posterSrc: SITE_ASSETS.mascotStandingHero,
      videoSrc: SITE_ASSETS.heroMascotVideo,
      onError: vi.fn(),
    }),
  );
  expect(html).toContain(`poster="${SITE_ASSETS.mascotStandingHero}"`);
  expect(html).not.toMatch(/<video[^>]*autoplay/i);
  expect(html).toContain('preload="none"');
});
