import type gsapType from 'gsap';
import type { ScrollTrigger as ScrollTriggerType } from 'gsap/ScrollTrigger';

export interface GsapRuntime {
  readonly gsap: typeof gsapType;
  readonly ScrollTrigger: typeof ScrollTriggerType;
}

let cachedRuntimePromise: Promise<GsapRuntime | null> | null = null;

/**
 * Lazily loads GSAP and ScrollTrigger once on the client, registers the plugin,
 * and falls back cleanly to null if loading fails.
 */
export function loadGsapRuntime(): Promise<GsapRuntime | null> {
  if (typeof window === 'undefined') {
    return Promise.resolve(null);
  }

  if (cachedRuntimePromise !== null) {
    return cachedRuntimePromise;
  }

  cachedRuntimePromise = Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
    .then(([gsapModule, scrollTriggerModule]) => {
      const gsap = gsapModule.gsap ?? gsapModule.default;
      const { ScrollTrigger } = scrollTriggerModule;

      gsap.registerPlugin(ScrollTrigger);

      return { gsap, ScrollTrigger };
    })
    .catch((error: unknown) => {
      cachedRuntimePromise = null;
      console.error('Failed to load GSAP editorial motion runtime; using static layout.', error);
      return null;
    });

  return cachedRuntimePromise;
}
