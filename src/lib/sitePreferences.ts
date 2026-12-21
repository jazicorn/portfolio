/** Opt-outs are local to the browser. Never read or write a visitor's state on the server. */
export const REDUCE_MOTION_KEY = 'jazicorn:reduce-motion';
export const PREFERENCE_ON = '1';

export const reducedMotion = createPreference(REDUCE_MOTION_KEY);
export const shortcutsDisabled = createPreference('jazicorn:disable-shortcuts');

/** Share a boolean flag between React subscribers, even when persistence is blocked. */
export function createPreference(key: string) {
  const listeners = new Set<() => void>();
  let value: boolean | undefined;

  function getSnapshot(): boolean {
    if (typeof window === 'undefined') return false;
    if (value !== undefined) return value;
    try {
      value = window.localStorage.getItem(key) === PREFERENCE_ON;
    } catch {
      value = false;
    }
    return value;
  }

  function update(next: boolean): void {
    value = next;
    for (const notify of listeners) notify();
  }

  function toggle(): void {
    if (typeof window === 'undefined') return;
    const next = !getSnapshot();
    try {
      if (next) window.localStorage.setItem(key, PREFERENCE_ON);
      else window.localStorage.removeItem(key);
    } catch {
      // Keep this tab usable when private browsing or quota limits prevent writes.
      return update(next);
    }
    update(next);
  }

  function onStorage(event: StorageEvent): void {
    if (event.key !== key && event.key !== null) return;
    if (event.storageArea === window.localStorage) update(event.newValue === PREFERENCE_ON);
  }

  function subscribe(notify: () => void): () => void {
    listeners.add(notify);
    if (listeners.size === 1) window.addEventListener('storage', onStorage);
    return () => {
      listeners.delete(notify);
      if (!listeners.size) window.removeEventListener('storage', onStorage);
    };
  }

  return { getSnapshot, getServerSnapshot: () => false, subscribe, toggle };
}
