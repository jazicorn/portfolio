export const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

/**
 * Safely probes WebGL 2 availability in the browser and immediately releases the probe context.
 */
export function detectWebGL2Support(): boolean {
  if (typeof document === 'undefined') {
    return false;
  }

  try {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('webgl2');

    if (!context) {
      return false;
    }

    context.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

/**
 * Reads the current user reduced-motion preference, defaulting conservatively to true off-client.
 */
export function getPrefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return true;
  }

  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

/**
 * Reads whether the current browser tab is visible, defaulting to true off-client.
 */
export function getIsDocumentVisible(): boolean {
  if (typeof document === 'undefined') {
    return true;
  }

  return document.visibilityState === 'visible';
}
