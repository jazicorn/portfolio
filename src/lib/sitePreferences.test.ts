import { afterEach, describe, expect, it, vi } from 'vite-plus/test';
import { createPreference } from './sitePreferences';

const KEY = 'test-preference';

afterEach(() => vi.unstubAllGlobals());

describe('site preferences', () => {
  it('restores an opt-out on later visits without changing the server snapshot', () => {
    const entries = new Map<string, string>();
    const localStorage = {
      getItem: (key: string) => entries.get(key) ?? null,
      setItem: (key: string, value: string) => entries.set(key, value),
      removeItem: (key: string) => entries.delete(key),
    };
    vi.stubGlobal('window', { localStorage });
    createPreference(KEY).toggle();
    const returning = createPreference(KEY);
    expect(returning.getServerSnapshot()).toBe(false);
    expect(returning.getSnapshot()).toBe(true);
    returning.toggle();
    expect(createPreference(KEY).getSnapshot()).toBe(false);
  });

  it('keeps the preference usable in memory if access is denied and releases subscribers', () => {
    class RestrictedWindow extends EventTarget {
      get localStorage(): never {
        throw new Error('Storage blocked');
      }
    }
    vi.stubGlobal('window', new RestrictedWindow());
    const preference = createPreference(KEY);
    const notify = vi.fn();
    const unsubscribe = preference.subscribe(notify);
    preference.toggle();
    expect(preference.getSnapshot()).toBe(true);
    unsubscribe();
    preference.toggle();
    expect(preference.getSnapshot()).toBe(false);
    expect(notify).toHaveBeenCalledOnce();
  });
});
