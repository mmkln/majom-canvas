export const THEME_PREFERENCES = ['light', 'dark', 'system'] as const;

export type ThemePreference = (typeof THEME_PREFERENCES)[number];
export type AppTheme = Exclude<ThemePreference, 'system'>;

export const DEFAULT_THEME_PREFERENCE: ThemePreference = 'dark';

export function normalizeThemePreference(
  value: unknown
): ThemePreference | null {
  return typeof value === 'string' &&
    THEME_PREFERENCES.includes(value as ThemePreference)
    ? (value as ThemePreference)
    : null;
}

export function resolveAppTheme(
  preference: ThemePreference,
  systemTheme: AppTheme
): AppTheme {
  return preference === 'system' ? systemTheme : preference;
}

export function resolveSystemTheme(
  mediaQuery: Pick<MediaQueryList, 'matches'>
): AppTheme {
  return mediaQuery.matches ? 'dark' : 'light';
}
