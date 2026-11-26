import {
  DEFAULT_THEME_PREFERENCE,
  normalizeThemePreference,
  type ThemePreference,
} from './AppTheme.ts';

export const THEME_PREFERENCE_STORAGE_KEY = 'majom.ui.theme.preference';

export function readThemePreference(
  storage: Pick<Storage, 'getItem'> | null = getLocalStorage()
): ThemePreference {
  if (!storage) return DEFAULT_THEME_PREFERENCE;

  try {
    return (
      normalizeThemePreference(storage.getItem(THEME_PREFERENCE_STORAGE_KEY)) ??
      DEFAULT_THEME_PREFERENCE
    );
  } catch {
    return DEFAULT_THEME_PREFERENCE;
  }
}

export function writeThemePreference(
  preference: ThemePreference,
  storage: Pick<Storage, 'setItem'> | null = getLocalStorage()
): void {
  if (!storage) return;

  try {
    storage.setItem(THEME_PREFERENCE_STORAGE_KEY, preference);
  } catch {
    // Storage can be unavailable in restricted browser contexts.
  }
}

function getLocalStorage(): Storage | null {
  if (typeof window === 'undefined') return null;

  try {
    return window.localStorage;
  } catch {
    return null;
  }
}
