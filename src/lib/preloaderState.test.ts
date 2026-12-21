import { describe, expect, it } from 'vite-plus/test';
import { REDUCED_MOTION_QUERY } from '../motion/capabilities';
import {
  PRELOADER_SKIP_ATTRIBUTE,
  PRELOADER_STORAGE_KEY,
  buildPreloaderBootstrapScript,
  computePreloaderProgress,
  readPreloaderSeen,
  shouldShowPreloader,
  writePreloaderSeen,
  type StorageLike,
} from './preloaderState';

function createMemoryStorage(): StorageLike {
  const store = new Map<string, string>();
  return {
    getItem: (key) => store.get(key) ?? null,
    setItem: (key, value) => {
      store.set(key, value);
    },
  };
}

describe('shouldShowPreloader', () => {
  it('shows only on unseen sessions when reduced motion is off', () => {
    expect(shouldShowPreloader({ hasSeenInSession: false, prefersReducedMotion: false })).toBe(
      true,
    );
    expect(shouldShowPreloader({ hasSeenInSession: true, prefersReducedMotion: false })).toBe(
      false,
    );
    expect(shouldShowPreloader({ hasSeenInSession: false, prefersReducedMotion: true })).toBe(
      false,
    );
  });
});

describe('buildPreloaderBootstrapScript', () => {
  it('embeds the session key, reduced-motion query, and skip attribute', () => {
    const script = buildPreloaderBootstrapScript();

    expect(script).toContain(JSON.stringify(PRELOADER_STORAGE_KEY));
    expect(script).toContain(JSON.stringify(PRELOADER_SKIP_ATTRIBUTE));
    expect(script).toContain(JSON.stringify(REDUCED_MOTION_QUERY));
    expect(script).toContain('document.documentElement.setAttribute');
  });
});

describe('computePreloaderProgress', () => {
  it('eases smoothly toward the 92% cap while waiting for readiness', () => {
    const start = computePreloaderProgress({
      elapsedMs: 0,
      minDurationMs: 1000,
      maxDurationMs: 1800,
      isReady: false,
    });
    const midpoint = computePreloaderProgress({
      elapsedMs: 500,
      minDurationMs: 1000,
      maxDurationMs: 1800,
      isReady: false,
    });
    const waitingPastMin = computePreloaderProgress({
      elapsedMs: 1200,
      minDurationMs: 1000,
      maxDurationMs: 1800,
      isReady: false,
    });

    expect(start).toBe(0);
    expect(midpoint).toBeGreaterThan(start);
    expect(midpoint).toBeLessThan(92);
    expect(waitingPastMin).toBe(92);
  });

  it('reaches 100% once ready past minDuration or when maxDuration safety ceiling hits', () => {
    expect(
      computePreloaderProgress({
        elapsedMs: 950,
        minDurationMs: 950,
        maxDurationMs: 1800,
        isReady: true,
      }),
    ).toBe(100);

    expect(
      computePreloaderProgress({
        elapsedMs: 1800,
        minDurationMs: 950,
        maxDurationMs: 1800,
        isReady: false,
      }),
    ).toBe(100);
  });

  it('clamps negative or non-finite elapsed time to 0 and advances monotonically', () => {
    const negative = computePreloaderProgress({
      elapsedMs: -50,
      minDurationMs: 1000,
      maxDurationMs: 1800,
      isReady: false,
    });
    const invalid = computePreloaderProgress({
      elapsedMs: Number.NaN,
      minDurationMs: 1000,
      maxDurationMs: 1800,
      isReady: false,
    });
    const quarter = computePreloaderProgress({
      elapsedMs: 250,
      minDurationMs: 1000,
      maxDurationMs: 1800,
      isReady: false,
    });
    const threeQuarters = computePreloaderProgress({
      elapsedMs: 750,
      minDurationMs: 1000,
      maxDurationMs: 1800,
      isReady: false,
    });

    expect(negative).toBe(0);
    expect(invalid).toBe(0);
    expect(quarter).toBeGreaterThan(0);
    expect(threeQuarters).toBeGreaterThan(quarter);
  });
});

describe('session storage helpers', () => {
  it('reads and writes the session flag and ignores throwing storage backends', () => {
    const storage = createMemoryStorage();
    expect(readPreloaderSeen(storage)).toBe(false);

    writePreloaderSeen(storage);
    expect(readPreloaderSeen(storage)).toBe(true);
    expect(storage.getItem(PRELOADER_STORAGE_KEY)).toBe('1');

    const brokenStorage: StorageLike = {
      getItem: () => {
        throw new Error('blocked');
      },
      setItem: () => {
        throw new Error('blocked');
      },
    };

    expect(readPreloaderSeen(brokenStorage)).toBe(false);
    expect(() => writePreloaderSeen(brokenStorage)).not.toThrow();
  });
});
