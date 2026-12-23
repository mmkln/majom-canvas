// @vitest-environment jsdom
/// <reference types="vite/client" />
import { afterEach, expect, it, vi } from 'vitest';
import html from '../index.html?raw';
import { PublicLandingPage } from './PublicLandingPage.ts';

afterEach(() => {
  vi.unstubAllGlobals();
  document.body.replaceChildren();
});

it('moves the example goal by keyboard, tracks progress and resets the plan', () => {
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe = vi.fn();
      disconnect = vi.fn();
    }
  );
  const doc = new DOMParser().parseFromString(html, 'text/html');
  document.body.append(doc.querySelector('main')!);
  const page = new PublicLandingPage({ onSignIn: vi.fn() });
  page.show();
  page.show();
  const goal = document.querySelector<HTMLButtonElement>('.demo-goal')!;
  const node = goal.parentElement!;
  Object.defineProperty(document.querySelector('.plan-demo'), 'clientHeight', {
    value: 340,
  });
  goal.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown' }));
  expect(node.style.top).toBe('12px');
  document.querySelectorAll('input')[1].click();
  expect(document.querySelector('output')?.value).toBe(
    'Progress: 2 of 4 (50%)'
  );
  document.querySelector<HTMLButtonElement>('.reset-demo')!.click();
  expect(node.style.top).toBe('');
  expect(document.querySelector('output')?.value).toBe(
    'Progress: 1 of 4 (25%)'
  );
  page.destroy();
});
