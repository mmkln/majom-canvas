import type { AppRuntime, AppRuntimeSnapshot } from './AppRuntime.ts';
import { resolveSystemTheme } from './AppTheme.ts';
import { writeThemePreference } from './themePreferenceStorage.ts';

const DARK_BROWSER_THEME_COLOR = '#09090b';
const LIGHT_BROWSER_THEME_COLOR = '#ffffff';

function getColorSchemeMediaQuery(): MediaQueryList {
  if (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function'
  ) {
    return window.matchMedia('(prefers-color-scheme: dark)');
  }

  return {
    matches: false,
    media: '(prefers-color-scheme: dark)',
    onchange: null,
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
    addListener: () => undefined,
    removeListener: () => undefined,
    dispatchEvent: () => true,
  } as MediaQueryList;
}

type ThemeDomBindingOptions = {
  root?: HTMLElement;
  mediaQuery?: MediaQueryList;
  themeColorMeta?: HTMLMetaElement | null;
};

export class ThemeDomBinding {
  private readonly root: HTMLElement;
  private readonly mediaQuery: MediaQueryList;
  private readonly themeColorMeta: HTMLMetaElement | null;
  private disposeRuntimeSubscription: (() => void) | null = null;
  private mounted = false;

  constructor(
    private readonly runtime: AppRuntime,
    options: ThemeDomBindingOptions = {}
  ) {
    this.root = options.root ?? document.documentElement;
    this.mediaQuery = options.mediaQuery ?? getColorSchemeMediaQuery();
    this.themeColorMeta =
      options.themeColorMeta ??
      document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  }

  public mount(): void {
    if (this.mounted) return;
    this.mounted = true;

    this.runtime.setSystemTheme(resolveSystemTheme(this.mediaQuery));
    this.mediaQuery.addEventListener('change', this.handleSystemThemeChange);
    this.disposeRuntimeSubscription = this.runtime.subscribe(
      (snapshot) => this.applySnapshot(snapshot),
      { emitCurrent: true }
    );
  }

  public dispose(): void {
    if (!this.mounted) return;
    this.mounted = false;

    this.mediaQuery.removeEventListener('change', this.handleSystemThemeChange);
    this.disposeRuntimeSubscription?.();
    this.disposeRuntimeSubscription = null;
  }

  private readonly handleSystemThemeChange = (
    event: MediaQueryListEvent
  ): void => {
    this.runtime.setSystemTheme(event.matches ? 'dark' : 'light');
  };

  private applySnapshot(snapshot: AppRuntimeSnapshot): void {
    this.root.dataset.theme = snapshot.theme;
    this.root.style.colorScheme = snapshot.theme;
    writeThemePreference(snapshot.themePreference);
    this.themeColorMeta?.setAttribute(
      'content',
      snapshot.theme === 'dark'
        ? DARK_BROWSER_THEME_COLOR
        : LIGHT_BROWSER_THEME_COLOR
    );
  }
}
