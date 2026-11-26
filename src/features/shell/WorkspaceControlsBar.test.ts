// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { WorkspaceControlsBar } from './WorkspaceControlsBar.ts';
import { createAppRuntime } from '../../app-runtime/index.ts';
import { EnergyLevel } from './energy.ts';
import {
  TIME_CLUSTERING_TOGGLE_REQUEST_EVENT,
  WORKSPACE_VIEW_CHANGE_REQUEST_EVENT,
  isTimeClusteringToggleRequestDetail,
  isWorkspaceViewChangeRequestDetail,
} from './workspaceEvents.ts';

function getButtonByAriaLabel(
  root: HTMLElement,
  ariaLabel: string
): HTMLButtonElement | null {
  return root.querySelector(`button[aria-label="${ariaLabel}"]`);
}

function createDeferred<T>() {
  let resolve!: (value: T) => void;
  const promise = new Promise<T>((res) => {
    resolve = res;
  });
  return { promise, resolve };
}

describe('WorkspaceControlsBar sidebar variant', () => {
  it('uses shared sidebar rail buttons and dividers', () => {
    const bar = new WorkspaceControlsBar({
      initialView: 'canvas',
      initialChatOpen: true,
      initialTimeClusteringOpen: false,
      showKanban: true,
      showTimeClustering: true,
      showRoutines: true,
      showChat: true,
      variant: 'sidebar',
    });

    expect(bar.element.className).toContain('w-full');
    expect(bar.element.className).toContain('gap-1.5');

    const viewGroup = bar.element.querySelector('[role="radiogroup"]');
    expect(viewGroup).not.toBeNull();

    const canvasButton = bar.element.querySelector<HTMLButtonElement>(
      'button[data-view="canvas"]'
    );
    expect(canvasButton).not.toBeNull();
    expect(canvasButton?.getAttribute('data-component')).toBe('HudIconButton');
    expect(canvasButton?.getAttribute('data-sidebar-rail-button')).toBe('true');
    expect(canvasButton?.className).toContain('focus-visible:ring-ring');
    expect(canvasButton?.dataset.active).toBe('true');
    expect(canvasButton?.getAttribute('aria-checked')).toBe('true');
    expect(canvasButton?.style.background).toBe('');

    const routinesButton = getButtonByAriaLabel(bar.element, 'Open routines');
    expect(routinesButton).not.toBeNull();
    expect(routinesButton?.getAttribute('data-component')).toBe(
      'HudIconButton'
    );

    const timeButton = getButtonByAriaLabel(
      bar.element,
      'Toggle time clustering panel'
    );
    expect(timeButton).not.toBeNull();
    expect(timeButton?.dataset.active).toBe('false');

    const chatButton = getButtonByAriaLabel(
      bar.element,
      'Toggle AI assistant panel'
    );
    expect(chatButton).not.toBeNull();
    expect(chatButton?.dataset.active).toBe('true');

    const energyButton = getButtonByAriaLabel(bar.element, 'Select energy');
    expect(energyButton).not.toBeNull();
    expect(energyButton?.getAttribute('data-component')).toBe('HudIconButton');

    const railButtons = Array.from(
      bar.element.querySelectorAll<HTMLButtonElement>('button[aria-label]')
    );
    expect(
      railButtons.indexOf(chatButton as HTMLButtonElement)
    ).toBeGreaterThan(railButtons.indexOf(routinesButton as HTMLButtonElement));
    expect(
      railButtons.indexOf(energyButton as HTMLButtonElement)
    ).toBeGreaterThan(railButtons.indexOf(chatButton as HTMLButtonElement));
  });

  it('updates sidebar active state via shared data attributes instead of inline styles', () => {
    const bar = new WorkspaceControlsBar({
      initialView: 'canvas',
      initialChatOpen: false,
      initialTimeClusteringOpen: false,
      showKanban: true,
      showTimeClustering: true,
      showRoutines: true,
      showChat: true,
      variant: 'sidebar',
    });

    const canvasButton = bar.element.querySelector(
      'button[data-view="canvas"]'
    ) as HTMLButtonElement;
    const kanbanButton = bar.element.querySelector(
      'button[data-view="kanban"]'
    ) as HTMLButtonElement;
    const timeButton = getButtonByAriaLabel(
      bar.element,
      'Toggle time clustering panel'
    ) as HTMLButtonElement;
    const chatButton = getButtonByAriaLabel(
      bar.element,
      'Toggle AI assistant panel'
    ) as HTMLButtonElement;

    bar.setActiveView('kanban');
    bar.setChatOpen(true);
    bar.setTimeClusteringOpen(true);

    expect(canvasButton.dataset.active).toBe('false');
    expect(canvasButton.getAttribute('aria-checked')).toBe('false');
    expect(kanbanButton.dataset.active).toBe('true');
    expect(kanbanButton.getAttribute('aria-checked')).toBe('true');
    expect(timeButton.dataset.active).toBe('true');
    expect(chatButton.dataset.active).toBe('true');
    expect(kanbanButton.style.background).toBe('');
    expect(timeButton.style.background).toBe('');
    expect(chatButton.style.color).toBe('');
  });

  it('suppresses the base view active style when time clustering is fullscreen', () => {
    const bar = new WorkspaceControlsBar({
      initialView: 'canvas',
      initialTimeClusteringOpen: true,
      initialTimeClusteringLayoutMode: 'docked-left',
      showKanban: true,
      showTimeClustering: true,
      showRoutines: false,
      showChat: false,
      variant: 'sidebar',
    });

    const canvasButton = bar.element.querySelector(
      'button[data-view="canvas"]'
    ) as HTMLButtonElement;
    const timeButton = getButtonByAriaLabel(
      bar.element,
      'Toggle time clustering panel'
    ) as HTMLButtonElement;

    expect(canvasButton.dataset.active).toBe('true');
    expect(timeButton.dataset.active).toBe('true');

    bar.setTimeClusteringLayoutMode('fullscreen');

    expect(canvasButton.dataset.active).toBe('false');
    expect(canvasButton.getAttribute('aria-checked')).toBe('false');
    expect(timeButton.dataset.active).toBe('true');
  });

  it('requests a time clustering toggle without changing the base view', () => {
    const bar = new WorkspaceControlsBar({
      initialView: 'canvas',
      initialTimeClusteringOpen: true,
      showKanban: true,
      showTimeClustering: true,
      showRoutines: false,
      showChat: false,
      variant: 'sidebar',
    });

    const events: string[] = [];
    const handler = (event: Event): void => {
      const customEvent = event as CustomEvent<unknown>;
      if (!isTimeClusteringToggleRequestDetail(customEvent.detail)) return;
      events.push(
        typeof customEvent.detail.open === 'boolean'
          ? String(customEvent.detail.open)
          : 'toggle'
      );
    };
    window.addEventListener(TIME_CLUSTERING_TOGGLE_REQUEST_EVENT, handler);

    const timeButton = getButtonByAriaLabel(
      bar.element,
      'Toggle time clustering panel'
    ) as HTMLButtonElement;
    timeButton.click();

    window.removeEventListener(TIME_CLUSTERING_TOGGLE_REQUEST_EVENT, handler);

    expect(events).toEqual(['toggle']);
  });

  it('lets the active canvas button request a base view change while time clustering is open', () => {
    const bar = new WorkspaceControlsBar({
      initialView: 'canvas',
      initialTimeClusteringOpen: true,
      showKanban: true,
      showTimeClustering: true,
      showRoutines: false,
      showChat: false,
      variant: 'sidebar',
    });

    const events: string[] = [];
    const handler = (event: Event): void => {
      const customEvent = event as CustomEvent<unknown>;
      if (!isWorkspaceViewChangeRequestDetail(customEvent.detail)) return;
      events.push(customEvent.detail.view);
    };
    window.addEventListener(WORKSPACE_VIEW_CHANGE_REQUEST_EVENT, handler);

    const canvasButton = bar.element.querySelector(
      'button[data-view="canvas"]'
    ) as HTMLButtonElement;
    canvasButton.click();

    window.removeEventListener(WORKSPACE_VIEW_CHANGE_REQUEST_EVENT, handler);

    expect(events).toEqual(['canvas']);
  });
});

describe('WorkspaceControlsBar floating variant', () => {
  it('uses indigo active styles for selected controls', () => {
    const bar = new WorkspaceControlsBar({
      initialView: 'kanban',
      initialChatOpen: true,
      initialTimeClusteringOpen: true,
      showKanban: true,
      showTimeClustering: true,
      showRoutines: false,
      showChat: true,
      variant: 'floating',
    });

    const kanbanButton = bar.element.querySelector(
      'button[data-view="kanban"]'
    ) as HTMLButtonElement;
    const canvasButton = bar.element.querySelector(
      'button[data-view="canvas"]'
    ) as HTMLButtonElement;
    const chatButton = getButtonByAriaLabel(
      bar.element,
      'Toggle AI assistant panel'
    ) as HTMLButtonElement;
    const timeButton = getButtonByAriaLabel(
      bar.element,
      'Toggle time clustering panel'
    ) as HTMLButtonElement;

    expect(kanbanButton.dataset.active).toBe('true');
    expect(kanbanButton.style.background).toBe(
      'var(--interactive-primary-subtle)'
    );
    expect(kanbanButton.style.color).toBe(
      'var(--interactive-primary-foreground)'
    );
    expect(canvasButton.dataset.active).toBe('false');
    expect(canvasButton.style.background).toBe('transparent');
    expect(timeButton.dataset.active).toBe('true');
    expect(timeButton.style.background).toBe(
      'var(--interactive-primary-subtle)'
    );
    expect(chatButton.dataset.active).toBe('true');
    expect(chatButton.style.background).toBe(
      'var(--interactive-primary-subtle)'
    );
    expect(chatButton.style.color).toBe(
      'var(--interactive-primary-foreground)'
    );
  });

  it('renders a trailing accessory inside the same floating controls block', () => {
    const accessory = document.createElement('div');
    accessory.className = 'relative flex items-center shrink-0';
    const accessoryButton = document.createElement('button');
    accessoryButton.type = 'button';
    accessoryButton.setAttribute('aria-label', 'Open global menu');
    accessory.appendChild(accessoryButton);

    const bar = new WorkspaceControlsBar({
      initialView: 'canvas',
      showKanban: true,
      showTimeClustering: false,
      showRoutines: false,
      showNotes: false,
      showChat: false,
      showEnergy: false,
      trailingAccessory: accessory,
      variant: 'floating',
    });

    expect(bar.element.contains(accessory)).toBe(true);
    expect(bar.element.lastElementChild).toBe(accessory);
    expect(bar.element.children).toHaveLength(3);
    expect(bar.element.children[1]?.getAttribute('aria-hidden')).toBe('true');
  });

  it('renders the flows workspace button with the shared flows icon', () => {
    const bar = new WorkspaceControlsBar({
      initialView: 'canvas',
      showKanban: true,
      showFlows: true,
      showTimeClustering: false,
      showRoutines: false,
      showNotes: false,
      showChat: false,
      showEnergy: false,
      variant: 'floating',
    });

    const flowsButton = bar.element.querySelector<HTMLButtonElement>(
      'button[data-view="flows"]'
    );

    expect(flowsButton).not.toBeNull();
    expect(flowsButton?.getAttribute('aria-label')).toBe('Flows');
    expect(flowsButton?.querySelector('svg')?.dataset.iconName).toBe('flows');
  });

  it('renders a routines badge when today still has open habits', () => {
    const bar = new WorkspaceControlsBar({
      initialView: 'canvas',
      showKanban: true,
      showTimeClustering: false,
      showRoutines: true,
      showChat: false,
      showEnergy: false,
      variant: 'floating',
    }) as any;

    bar.syncRoutinesStatus({
      openCount: 3,
      completedCount: 5,
      totalDue: 8,
      archivedCount: 1,
      activeCount: 8,
    });

    const routinesButton = getButtonByAriaLabel(bar.element, 'Open routines');
    const badge = routinesButton?.querySelector<HTMLSpanElement>(
      '[data-role="workspace-controls-routines-badge"]'
    );

    expect(badge).not.toBeNull();
    expect(badge?.dataset.variant).toBe('count');
    expect(badge?.dataset.tone).toBe('success');
    expect(badge?.textContent).toBe('3');
  });

  it('refreshes control labels when locale changes', () => {
    const runtime = createAppRuntime({ initialLocale: 'en' });
    const bar = new WorkspaceControlsBar({
      runtime,
      initialView: 'canvas',
      initialChatOpen: false,
      initialTimeClusteringOpen: true,
      showKanban: true,
      showTimeClustering: true,
      showRoutines: true,
      showChat: true,
      variant: 'floating',
    });

    const routinesButton = getButtonByAriaLabel(bar.element, 'Open routines');
    const chatButton = getButtonByAriaLabel(
      bar.element,
      'Toggle AI assistant panel'
    );
    const timeButton = getButtonByAriaLabel(
      bar.element,
      'Toggle time clustering panel'
    );
    const energyButton = getButtonByAriaLabel(bar.element, 'Select energy');

    runtime.setLocale('uk');

    expect(routinesButton?.getAttribute('aria-label')).toBe('Відкрити рутини');
    expect(chatButton?.getAttribute('aria-label')).toBe(
      'Перемкнути панель AI асистента'
    );
    expect(timeButton?.title).toBe('Кластери часу');
    expect(energyButton?.getAttribute('aria-label')).toBe('Обрати енергію');
    expect(
      bar.element
        .querySelector('[role="radiogroup"]')
        ?.getAttribute('aria-label')
    ).toBe('Режим workspace');
  });

  it('updates the shared energy button icon after selecting an energy level', async () => {
    const runtime = createAppRuntime({
      initialLocale: 'en',
      energyService: {
        loadEnergy: async () => null,
        loadEnergyHistory: async () => [],
        saveEnergy: async (level) => ({
          id: 'energy-1',
          recordedAt: '2026-03-26T09:00:00.000Z',
          energy: level,
        }),
      },
    });
    const floatingBar = new WorkspaceControlsBar({
      runtime,
      initialView: 'canvas',
      showKanban: true,
      showTimeClustering: false,
      showRoutines: false,
      showChat: false,
      variant: 'floating',
    });
    document.body.appendChild(floatingBar.element);
    const sidebarBar = new WorkspaceControlsBar({
      runtime,
      initialView: 'canvas',
      showKanban: true,
      showTimeClustering: false,
      showRoutines: false,
      showChat: false,
      variant: 'sidebar',
    });
    document.body.appendChild(sidebarBar.element);

    const energyButton = getButtonByAriaLabel(
      floatingBar.element,
      'Select energy'
    ) as HTMLButtonElement;
    energyButton.click();

    expect(floatingBar.element.textContent).toContain('Energy now');

    const highOption = floatingBar.element.querySelector<HTMLButtonElement>(
      'button[data-energy-level="4"]'
    );
    expect(highOption).not.toBeNull();

    highOption?.click();
    await Promise.resolve();

    expect(energyButton.getAttribute('aria-label')).toBe(
      "Energy: It's rolling"
    );
    expect(
      energyButton.querySelector('svg')?.getAttribute('data-energy-glyph')
    ).toBe(EnergyLevel.HIGH);
    const sidebarEnergyButton = getButtonByAriaLabel(
      sidebarBar.element,
      "Energy: It's rolling"
    );
    expect(
      sidebarEnergyButton
        ?.querySelector('svg')
        ?.getAttribute('data-energy-glyph')
    ).toBe(EnergyLevel.HIGH);

    floatingBar.destroy();
    sidebarBar.destroy();
    floatingBar.element.remove();
    sidebarBar.element.remove();
  });

  it('updates the sidebar energy icon immediately before save resolves', async () => {
    const deferred = createDeferred<{
      id: string;
      recordedAt: string;
      energy: EnergyLevel;
    }>();
    const runtime = createAppRuntime({
      initialLocale: 'en',
      energyService: {
        loadEnergy: async () => null,
        loadEnergyHistory: async () => [],
        saveEnergy: () => deferred.promise,
      },
    });
    const sidebarBar = new WorkspaceControlsBar({
      runtime,
      initialView: 'canvas',
      showKanban: true,
      showTimeClustering: false,
      showRoutines: false,
      showChat: false,
      variant: 'sidebar',
    });
    document.body.appendChild(sidebarBar.element);

    const sidebarEnergyButton = getButtonByAriaLabel(
      sidebarBar.element,
      'Select energy'
    ) as HTMLButtonElement;
    sidebarEnergyButton.click();

    const highOption = sidebarBar.element.querySelector<HTMLButtonElement>(
      `button[data-energy-level="${EnergyLevel.HIGH}"]`
    );
    expect(highOption).not.toBeNull();

    highOption?.click();

    expect(
      sidebarEnergyButton
        .querySelector('svg')
        ?.getAttribute('data-energy-glyph')
    ).toBe(EnergyLevel.HIGH);

    deferred.resolve({
      id: 'energy-1',
      recordedAt: '2026-03-26T09:00:00.000Z',
      energy: EnergyLevel.HIGH,
    });
    await deferred.promise;
    await Promise.resolve();

    sidebarBar.destroy();
    sidebarBar.element.remove();
  });

  it('renders energy options from low to high in the picker scale', async () => {
    const runtime = createAppRuntime({
      initialLocale: 'en',
      energyService: {
        loadEnergy: async () => null,
        loadEnergyHistory: async () => [],
        saveEnergy: async (level) => ({
          id: 'energy-1',
          recordedAt: '2026-03-26T09:00:00.000Z',
          energy: level,
        }),
      },
    });
    const bar = new WorkspaceControlsBar({
      runtime,
      initialView: 'canvas',
      showKanban: true,
      showTimeClustering: false,
      showRoutines: false,
      showChat: false,
      variant: 'floating',
    });
    document.body.appendChild(bar.element);

    const energyButton = getButtonByAriaLabel(
      bar.element,
      'Select energy'
    ) as HTMLButtonElement;
    energyButton.click();

    const optionOrder = Array.from(
      bar.element.querySelectorAll<HTMLButtonElement>(
        'button[data-energy-level]'
      )
    ).map((button) => button.dataset.energyLevel);

    expect(optionOrder).toEqual([
      EnergyLevel.VERY_LOW,
      EnergyLevel.LOW,
      EnergyLevel.NEUTRAL,
      EnergyLevel.HIGH,
      EnergyLevel.VERY_HIGH,
    ]);

    bar.destroy();
    bar.element.remove();
  });

  it('shows a stats action at the bottom of the energy dropdown and opens the modal', async () => {
    const runtime = createAppRuntime({
      initialLocale: 'en',
      energyService: {
        loadEnergy: async () => null,
        loadEnergyHistory: async () => [],
        saveEnergy: async (level) => ({
          id: 'energy-1',
          recordedAt: '2026-03-26T09:00:00.000Z',
          energy: level,
        }),
      },
    });
    const bar = new WorkspaceControlsBar({
      runtime,
      initialView: 'canvas',
      showKanban: true,
      showTimeClustering: false,
      showRoutines: false,
      showChat: false,
      variant: 'floating',
    });
    document.body.appendChild(bar.element);

    const energyButton = getButtonByAriaLabel(
      bar.element,
      'Select energy'
    ) as HTMLButtonElement;
    energyButton.click();

    const statsButton = bar.element.querySelector<HTMLButtonElement>(
      'button[data-role="energy-stats-button"]'
    );
    expect(statsButton).not.toBeNull();
    expect(
      bar.element.querySelector('[data-component="HudDivider"]')
    ).not.toBeNull();

    statsButton?.click();
    await Promise.resolve();
    await new Promise((resolve) => window.setTimeout(resolve, 0));

    expect(document.body.textContent).toContain('Energy stats');
    expect(document.body.textContent).toContain('No energy entries yet.');

    bar.destroy();
    bar.element.remove();
    document
      .querySelectorAll('[data-component="ModalOverlay"]')
      .forEach((node) => node.remove());
  });

  it('keeps the hovered energy preview stable while moving between battery bars', () => {
    const runtime = createAppRuntime({
      initialLocale: 'en',
      energyService: {
        loadEnergy: async () => null,
        loadEnergyHistory: async () => [],
        saveEnergy: async (level) => ({
          id: 'energy-1',
          recordedAt: '2026-03-26T09:00:00.000Z',
          energy: level,
        }),
      },
    });
    const bar = new WorkspaceControlsBar({
      runtime,
      initialView: 'canvas',
      showKanban: true,
      showTimeClustering: false,
      showRoutines: false,
      showChat: false,
      variant: 'floating',
    });
    document.body.appendChild(bar.element);

    const energyButton = getButtonByAriaLabel(
      bar.element,
      'Select energy'
    ) as HTMLButtonElement;
    energyButton.click();

    const lowButton = bar.element.querySelector<HTMLButtonElement>(
      `button[data-energy-level="${EnergyLevel.LOW}"]`
    );
    expect(lowButton).not.toBeNull();

    const lowLabel = lowButton?.getAttribute('aria-label') ?? '';
    lowButton?.dispatchEvent(new MouseEvent('mouseenter'));
    expect(bar.element.textContent).toContain(lowLabel);

    lowButton?.dispatchEvent(new MouseEvent('mouseleave'));
    expect(bar.element.textContent).toContain(lowLabel);

    const batteryShell = lowButton?.parentElement?.parentElement as HTMLElement;
    batteryShell.dispatchEvent(new MouseEvent('mouseleave'));
    expect(bar.element.textContent).not.toContain(lowLabel);

    bar.destroy();
    bar.element.remove();
  });
});
