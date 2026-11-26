import { describe, expect, it } from 'vitest';
import {
  DEFAULT_THEME_PREFERENCE,
  normalizeThemePreference,
  resolveAppTheme,
  resolveSystemTheme,
} from './AppTheme.ts';

describe('AppTheme', () => {
  it('defaults to dark when the user has not selected a preference', () => {
    expect(DEFAULT_THEME_PREFERENCE).toBe('dark');
  });

  it('normalizes only supported preferences', () => {
    expect(normalizeThemePreference('light')).toBe('light');
    expect(normalizeThemePreference('dark')).toBe('dark');
    expect(normalizeThemePreference('system')).toBe('system');
    expect(normalizeThemePreference('sepia')).toBeNull();
    expect(normalizeThemePreference(null)).toBeNull();
  });

  it('resolves explicit and system preferences', () => {
    expect(resolveAppTheme('light', 'dark')).toBe('light');
    expect(resolveAppTheme('dark', 'light')).toBe('dark');
    expect(resolveAppTheme('system', 'dark')).toBe('dark');
    expect(resolveSystemTheme({ matches: false })).toBe('light');
    expect(resolveSystemTheme({ matches: true })).toBe('dark');
  });
});
