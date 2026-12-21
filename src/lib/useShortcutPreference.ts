import { useSyncExternalStore } from 'react';
import { shortcutsDisabled } from './sitePreferences';

/** Keep global single-key actions and their visible hints in sync. */
export function useShortcutPreference(): boolean {
  const { subscribe, getSnapshot, getServerSnapshot } = shortcutsDisabled;
  return !useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
