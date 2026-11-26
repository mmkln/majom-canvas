// @vitest-environment jsdom
/// <reference types="vite/client" />
import { afterEach, describe, expect, it } from 'vitest';
import indexHtml from '../index.html?raw';

function readAuthRestoreScript(): string {
  const match = indexHtml.match(
    /<script>\s*(\(function \(\) \{[\s\S]*?data-majom-auth-restore[\s\S]*?\}\)\(\);)\s*<\/script>/
  );

  if (!match) {
    throw new Error('Auth restore guard script was not found in index.html.');
  }

  return match[1];
}

describe('index auth restore guard', () => {
  afterEach(() => {
    window.localStorage.clear();
    window.history.replaceState(null, '', '/');
    document.documentElement.removeAttribute('data-majom-auth-restore');
  });

  it('paints the public landing immediately when there is no session hint', () => {
    window.eval(readAuthRestoreScript());

    expect(
      document.documentElement.hasAttribute('data-majom-auth-restore')
    ).toBe(false);
  });

  it('hides the public landing while a refresh-token session is restored', () => {
    window.localStorage.setItem('refresh', 'refresh-token');

    window.eval(readAuthRestoreScript());

    expect(
      document.documentElement.getAttribute('data-majom-auth-restore')
    ).toBe('pending');
  });

  it('hides the public landing while an SSO callback is processed', () => {
    window.history.replaceState(null, '', '/#sso_code=one-time-code');

    window.eval(readAuthRestoreScript());

    expect(
      document.documentElement.getAttribute('data-majom-auth-restore')
    ).toBe('pending');
  });
});
