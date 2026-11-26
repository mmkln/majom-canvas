// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { createAppRuntime } from './AppRuntime.ts';
import { ThemeDomBinding } from './ThemeDomBinding.ts';
import { THEME_PREFERENCE_STORAGE_KEY } from './themePreferenceStorage.ts';

type ChangeListener = (event: MediaQueryListEvent) => void;

function createMediaQuery(initialMatches: boolean): MediaQueryList & {
  emit(matches: boolean): void;
} {
  let matches = initialMatches;
  const listeners = new Set<ChangeListener>();

  const mediaQuery = {
    media: '(prefers-color-scheme: dark)',
    get matches() {
      return matches;
    },
    onchange: null,
    addEventListener(_type: string, listener: ChangeListener) {
      listeners.add(listener);
    },
    removeEventListener(_type: string, listener: ChangeListener) {
      listeners.delete(listener);
    },
    addListener(listener: ChangeListener | null) {
      if (listener) listeners.add(listener);
    },
    removeListener(listener: ChangeListener | null) {
      if (listener) listeners.delete(listener);
    },
    dispatchEvent() {
      return true;
    },
    emit(nextMatches) {
      matches = nextMatches;
      const event = { matches } as MediaQueryListEvent;
      listeners.forEach((listener) => listener(event));
    },
  };

  return mediaQuery as unknown as MediaQueryList & {
    emit(matches: boolean): void;
  };
}

describe('ThemeDomBinding', () => {
  afterEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
    document.documentElement.style.colorScheme = '';
    document.head.innerHTML = '';
  });

  it('applies and persists the resolved theme', () => {
    const meta = document.createElement('meta');
    meta.name = 'theme-color';
    document.head.append(meta);
    const mediaQuery = createMediaQuery(true);
    const runtime = createAppRuntime({ initialThemePreference: 'system' });
    const binding = new ThemeDomBinding(runtime, {
      mediaQuery,
      themeColorMeta: meta,
    });

    binding.mount();

    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(document.documentElement.style.colorScheme).toBe('dark');
    expect(meta.content).toBe('#09090b');
    expect(localStorage.getItem(THEME_PREFERENCE_STORAGE_KEY)).toBe('system');

    runtime.setThemePreference('light');

    expect(document.documentElement.dataset.theme).toBe('light');
    expect(meta.content).toBe('#ffffff');
    expect(localStorage.getItem(THEME_PREFERENCE_STORAGE_KEY)).toBe('light');

    binding.dispose();
  });

  it('tracks system changes and stops after dispose', () => {
    const mediaQuery = createMediaQuery(false);
    const runtime = createAppRuntime({ initialThemePreference: 'system' });
    const binding = new ThemeDomBinding(runtime, { mediaQuery });

    binding.mount();
    mediaQuery.emit(true);
    expect(document.documentElement.dataset.theme).toBe('dark');

    binding.dispose();
    mediaQuery.emit(false);
    expect(document.documentElement.dataset.theme).toBe('dark');
  });
});
