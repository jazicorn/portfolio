import { runInNewContext } from 'node:vm';
import { describe, expect, it, vi } from 'vite-plus/test';
import {
  PRELOADER_ACTIVE_ATTRIBUTE,
  PRELOADER_COMPLETE_EVENT,
  PRELOADER_EXIT_DURATION_MS,
  PRELOADER_MAX_DURATION_MS,
  PRELOADER_READY_HOLD_MS,
  PRELOADER_SKIP_ID,
  PRELOADER_STORAGE_KEY,
  buildPreloaderBootstrapScript,
  computePreloaderProgress,
  readPreloaderSeen,
  shouldShowPreloader,
  writePreloaderSeen,
  type StorageLike,
} from './preloaderState';
import { PREFERENCE_ON, REDUCE_MOTION_KEY } from './sitePreferences';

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
  function visit(
    storage = createMemoryStorage(),
    reduced = false,
    localStorage = createMemoryStorage(),
  ) {
    const attributes = new Map<string, string>();
    const skip = { id: PRELOADER_SKIP_ID, focus: vi.fn(), closest: vi.fn() };
    const document = Object.assign(new EventTarget(), {
      getElementById: (id: string) => (id === skip.id ? skip : null),
      documentElement: {
        setAttribute: attributes.set.bind(attributes),
        removeAttribute: attributes.delete.bind(attributes),
      },
    });
    let expire: (() => void) | undefined;
    let deadline: number | undefined;
    runInNewContext(buildPreloaderBootstrapScript(), {
      document,
      performance: { now: () => 137.5 },
      window: { sessionStorage: storage, localStorage, matchMedia: () => ({ matches: reduced }) },
      setTimeout: (callback: () => void, delay: number) => {
        expire = callback;
        deadline = delay;
      },
      clearTimeout: () => {},
    });
    return { document, attributes, expire: () => expire?.(), deadline, storage, skip };
  }

  it('includes hydration in the loading budget and reserves the ready and exit sequence', () => {
    const page = visit();
    expect(page.attributes.get(PRELOADER_ACTIVE_ATTRIBUTE)).toBe('137.5');
    expect(page.deadline).toBe(
      PRELOADER_MAX_DURATION_MS + PRELOADER_READY_HOLD_MS + PRELOADER_EXIT_DURATION_MS,
    );
  });

  it('releases a stalled first visit without hydration and skips subsequent visits', () => {
    const page = visit();
    expect(page.attributes.has(PRELOADER_ACTIVE_ATTRIBUTE)).toBe(true);
    page.expire();
    expect(page.attributes.size).toBe(0);
    expect(visit(page.storage).attributes.size).toBe(0);
  });

  it('allows an in-progress reveal to finish but still releases a stalled exit', () => {
    const page = visit();
    page.skip.closest.mockReturnValue({});
    page.expire();
    expect(page.attributes.has(PRELOADER_ACTIVE_ATTRIBUTE)).toBe(true);
    page.expire();
    expect(page.attributes.size).toBe(0);
  });

  it('lets Escape dismiss the curtain before React loads', () => {
    const page = visit();
    page.document.dispatchEvent(Object.assign(new Event('keydown'), { key: 'Escape' }));
    expect(page.attributes.size).toBe(0);
    expect(readPreloaderSeen(page.storage)).toBe(true);
  });

  it('keeps Tab on Skip until the controller finishes, then releases keyboard navigation', () => {
    const { document, skip } = visit();
    const tab = () => Object.assign(new Event('keydown', { cancelable: true }), { key: 'Tab' });
    expect(document.dispatchEvent(tab())).toBe(false);
    expect(skip.focus).toHaveBeenCalledOnce();
    document.dispatchEvent(new Event(PRELOADER_COMPLETE_EVENT));
    expect(document.dispatchEvent(tab())).toBe(true);
  });

  it('leaves the page exposed on reduced-motion visits', () => {
    expect(visit(createMemoryStorage(), true).attributes.size).toBe(0);
  });

  it('honors the saved site setting before hydration on a fresh session', () => {
    const saved = createMemoryStorage();
    saved.setItem(REDUCE_MOTION_KEY, PREFERENCE_ON);
    expect(visit(createMemoryStorage(), false, saved).attributes.size).toBe(0);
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
