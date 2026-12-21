import { useRouter } from '@tanstack/react-router';
import { useEffect, type ReactNode } from 'react';
import { loadGsapRuntime } from '../../motion/gsapRuntime';
import { shouldEnableSmoothScroll } from '../../motion/stageState';
import { useIsMounted } from '../../motion/useIsMounted';
import { useReducedMotion } from '../../motion/useReducedMotion';

const MILLISECONDS_PER_SECOND = 1000;

interface LenisController {
  readonly reset: () => void;
  readonly destroy: () => void;
}

export interface SmoothScrollProviderProps {
  readonly children: ReactNode;
}

/**
 * Lazily enables Lenis smooth wheel scrolling synchronized with GSAP ScrollTrigger on the client
 * when reduced motion is inactive, falling back cleanly to native scroll on SSR or reduced motion.
 */
export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const isMounted = useIsMounted();
  const prefersReducedMotion = useReducedMotion();
  const isEnabled = shouldEnableSmoothScroll({ isMounted, prefersReducedMotion });
  const router = useRouter();

  useEffect(() => {
    if (!isEnabled) {
      return;
    }

    let isCancelled = false;
    let controller: LenisController | undefined;
    // Cancel wheel inertia without writing a position over the router's restoration.
    const stopInertia = () => controller?.reset();
    const unsubscribe = router.subscribe('onBeforeNavigate', stopInertia);
    window.addEventListener('hashchange', stopInertia);
    void createLenisController().then((loaded) => {
      if (isCancelled) {
        loaded?.destroy();
        return;
      }
      controller = loaded;
    });

    return () => {
      isCancelled = true;
      unsubscribe();
      window.removeEventListener('hashchange', stopInertia);
      controller?.destroy();
    };
  }, [isEnabled, router]);

  return children;
}

async function createLenisController(): Promise<LenisController | undefined> {
  try {
    const [{ default: Lenis }, , gsapRuntime] = await Promise.all([
      import('lenis'),
      import('lenis/dist/lenis.css'),
      loadGsapRuntime(),
    ]);

    const lenis = new Lenis({
      autoRaf: !gsapRuntime,
      smoothWheel: true,
      syncTouch: false,
    });
    if (!gsapRuntime) return lenis;

    const { gsap, ScrollTrigger } = gsapRuntime;
    const handleScroll = () => ScrollTrigger.update();
    const handleTick = (timeSeconds: number) => {
      lenis.raf(timeSeconds * MILLISECONDS_PER_SECOND);
    };

    lenis.on('scroll', handleScroll);
    gsap.ticker.add(handleTick);
    gsap.ticker.lagSmoothing(0);

    return {
      reset: () => lenis.reset(),
      destroy: () => {
        lenis.off('scroll', handleScroll);
        gsap.ticker.remove(handleTick);
        lenis.destroy();
      },
    };
  } catch (error) {
    console.error('Failed to initialize smooth scrolling; continuing with native scroll.', error);
    return undefined;
  }
}
