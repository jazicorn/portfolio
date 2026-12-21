import { useSyncExternalStore } from 'react';
import { reducedMotion } from '../lib/sitePreferences';
import { REDUCED_MOTION_QUERY, getPrefersReducedMotion } from './capabilities';

function subscribeReducedMotion(onStoreChange: () => void): () => void {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return () => {};
  }

  const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
  mediaQuery.addEventListener('change', onStoreChange);

  return () => {
    mediaQuery.removeEventListener('change', onStoreChange);
  };
}

function getServerReducedMotion(): boolean {
  return true;
}

/**
 * Subscribes to `(prefers-reduced-motion: reduce)` with an SSR-safe conservative server snapshot.
 */
function useSystemReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeReducedMotion,
    getPrefersReducedMotion,
    getServerReducedMotion,
  );
}

/** Either preference can stop motion; the site cannot override the operating system. */
export function useMotionPreference() {
  const system = useSystemReducedMotion();
  const { subscribe, getSnapshot, getServerSnapshot } = reducedMotion;
  const site = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return { system, reduced: system || site };
}

/** The effective playback policy shared by stages, editorial motion and scrolling. */
export function useReducedMotion(): boolean {
  return useMotionPreference().reduced;
}
