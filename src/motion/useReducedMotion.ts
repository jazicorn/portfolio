import { useSyncExternalStore } from 'react';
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
export function useReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeReducedMotion,
    getPrefersReducedMotion,
    getServerReducedMotion,
  );
}
