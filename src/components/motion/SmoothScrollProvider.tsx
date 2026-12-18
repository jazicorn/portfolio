import { useEffect, type ReactNode } from 'react';
import { shouldEnableSmoothScroll } from '../../motion/stageState';
import { useIsMounted } from '../../motion/useIsMounted';
import { useReducedMotion } from '../../motion/useReducedMotion';

export interface SmoothScrollProviderProps {
  readonly children: ReactNode;
}

/**
 * Lazily enables Lenis smooth wheel scrolling on the client when reduced motion is inactive,
 * falling back cleanly to native browser scrolling on SSR, reduced motion, or load failure.
 */
export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const isMounted = useIsMounted();
  const prefersReducedMotion = useReducedMotion();
  const isEnabled = shouldEnableSmoothScroll({ isMounted, prefersReducedMotion });

  useEffect(() => {
    if (!isEnabled) {
      return;
    }

    let isCancelled = false;
    let destroyLenis: (() => void) | undefined;

    void createLenisDestroyer().then((destroy) => {
      if (isCancelled) {
        destroy?.();
        return;
      }

      destroyLenis = destroy;
    });

    return () => {
      isCancelled = true;
      destroyLenis?.();
    };
  }, [isEnabled]);

  return children;
}

async function createLenisDestroyer(): Promise<(() => void) | undefined> {
  try {
    const [{ default: Lenis }] = await Promise.all([
      import('lenis'),
      import('lenis/dist/lenis.css'),
    ]);

    const lenis = new Lenis({
      autoRaf: true,
      smoothWheel: true,
      syncTouch: false,
    });

    return () => {
      lenis.destroy();
    };
  } catch (error) {
    console.error('Failed to initialize smooth scrolling; continuing with native scroll.', error);
    return undefined;
  }
}
