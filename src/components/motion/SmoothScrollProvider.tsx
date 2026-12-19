import { useRouterState } from '@tanstack/react-router';
import { useEffect, useRef, type ReactNode } from 'react';
import { loadGsapRuntime } from '../../motion/gsapRuntime';
import { shouldEnableSmoothScroll } from '../../motion/stageState';
import { useIsMounted } from '../../motion/useIsMounted';
import { useReducedMotion } from '../../motion/useReducedMotion';

interface LenisController {
  readonly scrollToTop: () => void;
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
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const hash = useRouterState({ select: (state) => state.location.hash });
  const controllerRef = useRef<LenisController | null>(null);

  useEffect(() => {
    if (!isEnabled) {
      return;
    }

    let isCancelled = false;

    void createLenisController().then((controller) => {
      if (isCancelled) {
        controller?.destroy();
        return;
      }

      controllerRef.current = controller ?? null;
    });

    return () => {
      isCancelled = true;
      controllerRef.current?.destroy();
      controllerRef.current = null;
    };
  }, [isEnabled]);

  useEffect(() => {
    if (!isEnabled || hash) {
      return;
    }

    controllerRef.current?.scrollToTop();
  }, [isEnabled, pathname, hash]);

  return children;
}

async function createLenisController(): Promise<LenisController | undefined> {
  try {
    const [{ default: Lenis }, , gsapRuntime] = await Promise.all([
      import('lenis'),
      import('lenis/dist/lenis.css'),
      loadGsapRuntime(),
    ]);

    if (!gsapRuntime) {
      const lenis = new Lenis({
        autoRaf: true,
        smoothWheel: true,
        syncTouch: false,
      });

      return {
        scrollToTop: () => lenis.scrollTo(0, { immediate: true }),
        destroy: () => lenis.destroy(),
      };
    }

    const { gsap, ScrollTrigger } = gsapRuntime;
    const lenis = new Lenis({
      autoRaf: false,
      smoothWheel: true,
      syncTouch: false,
    });

    const handleScroll = () => ScrollTrigger.update();
    const handleTick = (timeSeconds: number) => {
      lenis.raf(timeSeconds * 1000);
    };

    lenis.on('scroll', handleScroll);
    gsap.ticker.add(handleTick);
    gsap.ticker.lagSmoothing(0);

    return {
      scrollToTop: () => {
        lenis.scrollTo(0, { immediate: true });
        ScrollTrigger.refresh();
      },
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
