// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import {
  readThemePreference,
  THEME_PREFERENCE_STORAGE_KEY,
  writeThemePreference,
} from './themePreferenceStorage.ts';

describe('theme preference storage', () => {
  afterEach(() => {
    localStorage.clear();
  });

  it('defaults to dark and ignores invalid persisted values', () => {
    expect(readThemePreference()).toBe('dark');

    localStorage.setItem(THEME_PREFERENCE_STORAGE_KEY, 'sepia');

    expect(readThemePreference()).toBe('dark');
  });

  it('round-trips a supported preference', () => {
    writeThemePreference('dark');

    expect(readThemePreference()).toBe('dark');
  });

  it('does not fail when storage is unavailable', () => {
    const throwingStorage = {
      getItem(): string | null {
        throw new Error('blocked');
      },
      setItem(): void {
        throw new Error('blocked');
      },
    };

    expect(readThemePreference(throwingStorage)).toBe('dark');
    expect(() => writeThemePreference('dark', throwingStorage)).not.toThrow();
  });
});
