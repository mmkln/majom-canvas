// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { buildTimeClusterSegmentsForDate } from '../../domain/projection.ts';
import { isoFromDateKeyMinute } from '../../domain/time.ts';
import type {
  TimeCluster,
  TimeClusterRecurrence,
  TimeClusteringLayoutMode,
  TimeClusteringStateSnapshot,
} from '../../domain/types.ts';
import type { TimeClusteringRepository } from '../../data/TimeClusteringRepository.ts';
import { TimeClusteringStore } from '../../state/TimeClusteringStore.ts';
import { TimeClusteringRootView } from './TimeClusteringRootView.ts';
import { createAppRuntime } from '../../../../app-runtime/index.ts';
import { TIME_CLUSTERING_TOGGLE_REQUEST_EVENT } from '../../../shell/workspaceEvents.ts';

function createCluster(params: {
  id: string;
  title: string;
  colorToken: string;
  startDateKey: string;
  startMinute: number;
  endDateKey?: string;
  endMinute: number;
  recurrence?: TimeClusterRecurrence;
  recurrenceEndDateKey?: string | null;
  recurrenceWeekdays?: number[];
}): TimeCluster {
  return {
    id: params.id,
    title: params.title,
    colorToken: params.colorToken,
    startAtIso: isoFromDateKeyMinute(params.startDateKey, params.startMinute),
    endAtIso: isoFromDateKeyMinute(
      params.endDateKey ?? params.startDateKey,
      params.endMinute
    ),
    recurrence: params.recurrence ?? 'none',
    recurrenceEndDateKey: params.recurrenceEndDateKey ?? null,
    recurrenceWeekdays: params.recurrenceWeekdays,
  };
}

function createRepository(
  snapshot: TimeClusteringStateSnapshot
): TimeClusteringRepository {
  return {
    load: () => snapshot,
    save: vi.fn(),
    clear: vi.fn(),
  };
}

function createSnapshot(
  overrides: Partial<TimeClusteringStateSnapshot> = {}
): TimeClusteringStateSnapshot {
  return {
    selectedDateKey: '2026-03-25',
    weekAnchorDateKey: '2026-03-25',
    lastWarnings: [],
    clusters: [
      createCluster({
        id: 'cluster-1',
        title: 'Deep work',
        colorToken: 'blue',
        startDateKey: '2026-03-25',
        startMinute: 9 * 60,
        endMinute: 10 * 60 + 30,
      }),
      createCluster({
        id: 'cluster-2',
        title: 'Meetings',
        colorToken: 'green',
        startDateKey: '2026-03-26',
        startMinute: 12 * 60,
        endMinute: 13 * 60,
      }),
      createCluster({
        id: 'cluster-3',
        title: 'Review',
        colorToken: 'amber',
        startDateKey: '2026-03-27',
        startMinute: 15 * 60,
        endMinute: 16 * 60,
      }),
    ],
    ...overrides,
  };
}

function createView(
  store: TimeClusteringStore,
  layoutMode: TimeClusteringLayoutMode = 'docked-left',
  showOverlapWarnings = true
): {
  view: TimeClusteringRootView;
  onLayoutModeChange: ReturnType<typeof vi.fn>;
  onShowOverlapWarningsChange: ReturnType<typeof vi.fn>;
} {
  const onLayoutModeChange = vi.fn((mode: TimeClusteringLayoutMode) => {
    view.setLayoutMode(mode);
  });
  const onShowOverlapWarningsChange = vi.fn((show: boolean) => {
    view.setShowOverlapWarnings(show);
  });
  const view = new TimeClusteringRootView({
    runtime: createAppRuntime({ initialLocale: 'en' }),
    store,
    layoutMode,
    showOverlapWarnings,
    onLayoutModeChange,
    onShowOverlapWarningsChange,
    onRefreshSuggestions: () => Promise.resolve([]),
  });
  return { view, onLayoutModeChange, onShowOverlapWarningsChange };
}

function dispatchPointerEvent(
  target: EventTarget,
  type: string,
  options: {
    button?: number;
    buttons?: number;
    clientX?: number;
    clientY?: number;
    pointerId?: number;
    pointerType?: string;
  } = {}
): void {
  const event = new MouseEvent(type, {
    bubbles: true,
    cancelable: true,
    button: options.button ?? 0,
    buttons:
      options.buttons ??
      (type === 'pointerup' || type === 'pointercancel' ? 0 : 1),
    clientX: options.clientX ?? 0,
    clientY: options.clientY ?? 0,
  });
  Object.defineProperty(event, 'pointerId', {
    configurable: true,
    value: options.pointerId ?? 1,
  });
  Object.defineProperty(event, 'pointerType', {
    configurable: true,
    value: options.pointerType ?? 'mouse',
  });
  target.dispatchEvent(event);
}

function dispatchContextMenuEvent(
  target: EventTarget,
  options: { clientX?: number; clientY?: number } = {}
): void {
  target.dispatchEvent(
    new MouseEvent('contextmenu', {
      bubbles: true,
      cancelable: true,
      button: 2,
      buttons: 2,
      clientX: options.clientX ?? 0,
      clientY: options.clientY ?? 0,
    })
  );
}

function dispatchDoubleClickEvent(
  target: EventTarget,
  options: { clientX?: number; clientY?: number } = {}
): void {
  target.dispatchEvent(
    new MouseEvent('dblclick', {
      bubbles: true,
      cancelable: true,
      button: 0,
      buttons: 1,
      clientX: options.clientX ?? 0,
      clientY: options.clientY ?? 0,
    })
  );
}

function getCluster(
  store: TimeClusteringStore,
  clusterId: string
): TimeCluster {
  const cluster = store
    .getSnapshot()
    .clusters.find((entry) => entry.id === clusterId);
  expect(cluster).toBeDefined();
  return cluster!;
}

function getClusterSegment(
  store: TimeClusteringStore,
  dateKey: string,
  clusterId: string
) {
  const cluster = getCluster(store, clusterId);
  const segment = buildTimeClusterSegmentsForDate(dateKey, [cluster]).find(
    (entry) => entry.cluster.id === clusterId
  );
  expect(segment).toBeDefined();
  return segment!;
}

function mockWeekColumnRects(dateKeys: string[]): void {
  const columnWidth = 100;
  const columnHeight = 24 * 56;
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(
    function mockGetBoundingClientRect(this: HTMLElement): DOMRect {
      if (this.dataset.role === 'calendar-day-column') {
        const dateKey = this.dataset.dateKey ?? '';
        const index = dateKeys.indexOf(dateKey);
        if (index >= 0) {
          const left = index * columnWidth;
          const top = 0;
          const right = left + columnWidth;
          const bottom = top + columnHeight;
          return {
            x: left,
            y: top,
            width: columnWidth,
            height: columnHeight,
            top,
            right,
            bottom,
            left,
            toJSON: () => ({}),
          } as DOMRect;
        }
      }

      return {
        x: 0,
        y: 0,
        width: 0,
        height: 0,
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        toJSON: () => ({}),
      } as DOMRect;
    }
  );
}

describe('TimeClusteringRootView', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 2, 25, 10, 0, 0));
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.useRealTimers();
    document.body.innerHTML = '';
  });

  it('switches the selected day from the day strip and rerenders the day column', () => {
    const store = new TimeClusteringStore(createRepository(createSnapshot()));
    const { view } = createView(store);
    const parent = document.createElement('div');
    document.body.appendChild(parent);

    view.mount(parent);

    const initialBlock = parent.querySelector<HTMLDivElement>(
      '[data-role="cluster-block"][data-cluster-id="cluster-1"]'
    );
    expect(initialBlock?.style.top).toBe('504px');
    expect(initialBlock?.style.height).toBe('84px');
    expect(initialBlock?.style.left).toBe('0px');
    expect(initialBlock?.style.width).toBe('100%');

    const hourSlots = parent.querySelectorAll<HTMLDivElement>(
      '[data-role="calendar-column"][data-date-key="2026-03-25"] [data-role="calendar-hour-slot"]'
    );
    expect(hourSlots).toHaveLength(24);
    expect(hourSlots[0]?.className).toContain('border-t');
    expect(hourSlots[1]?.className).toContain('border-t');

    const nextDayButton = parent.querySelector<HTMLButtonElement>(
      '[data-role="day-switch-button"][data-date-key="2026-03-26"]'
    );
    nextDayButton?.click();

    expect(store.getSnapshot().selectedDateKey).toBe('2026-03-26');
    expect(
      parent.querySelector(
        '[data-role="cluster-block"][data-cluster-id="cluster-1"]'
      )
    ).toBeNull();
    expect(
      parent.querySelector(
        '[data-role="cluster-block"][data-cluster-id="cluster-2"]'
      )
    ).not.toBeNull();

    view.unmount();
    store.destroy();
  });

  it('renders a dashed current-time line for non-today day columns in day mode', () => {
    const store = new TimeClusteringStore(
      createRepository(
        createSnapshot({
          selectedDateKey: '2026-03-26',
          weekAnchorDateKey: '2026-03-26',
        })
      )
    );
    const { view } = createView(store);
    const parent = document.createElement('div');
    document.body.appendChild(parent);

    view.mount(parent);

    const indicator = parent.querySelector<HTMLElement>(
      '[data-role="calendar-column"][data-date-key="2026-03-26"] [data-role="current-time-indicator"]'
    );
    const line = indicator?.querySelector<HTMLElement>(
      '[data-role="current-time-indicator-line"]'
    );

    expect(indicator).not.toBeNull();
    expect(indicator?.dataset.variant).toBe('dashed');
    expect(line?.style.backgroundRepeat).toBe('repeat-x');
    expect(line?.style.backgroundSize).toBe('20px 2px');
    expect(
      indicator?.querySelector('[data-role="current-time-indicator-dot"]')
    ).toBeNull();

    view.unmount();
    store.destroy();
  });

  it('keeps standalone clusters full width when another overlap exists earlier in the day', () => {
    const store = new TimeClusteringStore(
      createRepository(
        createSnapshot({
          clusters: [
            createCluster({
              id: 'cluster-overlap-a',
              title: 'Overlap A',
              colorToken: 'blue',
              startDateKey: '2026-03-25',
              startMinute: 9 * 60,
              endMinute: 10 * 60,
            }),
            createCluster({
              id: 'cluster-overlap-b',
              title: 'Overlap B',
              colorToken: 'green',
              startDateKey: '2026-03-25',
              startMinute: 9 * 60 + 30,
              endMinute: 10 * 60 + 30,
            }),
            createCluster({
              id: 'cluster-standalone',
              title: 'Standalone',
              colorToken: 'amber',
              startDateKey: '2026-03-25',
              startMinute: 14 * 60,
              endMinute: 15 * 60,
            }),
          ],
        })
      )
    );
    const { view } = createView(store);
    const parent = document.createElement('div');
    document.body.appendChild(parent);

    view.mount(parent);

    const overlapA = parent.querySelector<HTMLDivElement>(
      '[data-role="cluster-block"][data-cluster-id="cluster-overlap-a"]'
    );
    const overlapB = parent.querySelector<HTMLDivElement>(
      '[data-role="cluster-block"][data-cluster-id="cluster-overlap-b"]'
    );
    const standalone = parent.querySelector<HTMLDivElement>(
      '[data-role="cluster-block"][data-cluster-id="cluster-standalone"]'
    );

    expect(overlapA).not.toBeNull();
    expect(overlapB).not.toBeNull();
    expect(standalone).not.toBeNull();
    expect(overlapA?.style.width).not.toBe('100%');
    expect(overlapB?.style.width).not.toBe('100%');
    expect(standalone?.style.width).toBe('100%');
    expect(standalone?.style.left).toBe('0px');

    view.unmount();
    store.destroy();
  });

  it('selects a cluster and clears selection when the user clicks empty calendar space', () => {
    const store = new TimeClusteringStore(createRepository(createSnapshot()));
    const { view } = createView(store);
    const parent = document.createElement('div');
    document.body.appendChild(parent);

    view.mount(parent);

    const clusterBlock = parent.querySelector<HTMLDivElement>(
      '[data-role="cluster-block"][data-cluster-id="cluster-1"]'
    );
    expect(clusterBlock).not.toBeNull();

    dispatchPointerEvent(clusterBlock!, 'pointerdown', { clientY: 120 });
    dispatchPointerEvent(window, 'pointerup', { clientY: 120 });

    const selectedBlock = parent.querySelector<HTMLDivElement>(
      '[data-role="cluster-block"][data-cluster-id="cluster-1"][data-selected="true"]'
    );
    expect(selectedBlock).not.toBeNull();
    expect(
      parent.querySelectorAll('[data-role="cluster-resize-handle"]')
    ).toHaveLength(2);

    const emptyHourSlot = parent.querySelector<HTMLDivElement>(
      '[data-role="calendar-hour-slot"]'
    );
    expect(emptyHourSlot).not.toBeNull();

    dispatchPointerEvent(emptyHourSlot!, 'pointerdown', { clientY: 40 });

    expect(
      parent.querySelector(
        '[data-role="cluster-block"][data-cluster-id="cluster-1"][data-selected="true"]'
      )
    ).toBeNull();
    expect(
      parent.querySelectorAll('[data-role="cluster-resize-handle"]')
    ).toHaveLength(0);

    view.unmount();
    store.destroy();
  });

  it('shows an action menu for the selected cluster and can delete it', () => {
    const store = new TimeClusteringStore(createRepository(createSnapshot()));
    const { view } = createView(store);
    const parent = document.createElement('div');
    document.body.appendChild(parent);

    view.mount(parent);

    const clusterBlock = parent.querySelector<HTMLDivElement>(
      '[data-role="cluster-block"][data-cluster-id="cluster-1"]'
    );
    expect(clusterBlock).not.toBeNull();

    dispatchPointerEvent(clusterBlock!, 'pointerdown', { clientY: 120 });
    dispatchPointerEvent(window, 'pointerup', { clientY: 120 });

    const actionMenu = parent.querySelector<HTMLDivElement>(
      '[data-role="cluster-action-menu"]'
    );
    const deleteButton = parent.querySelector<HTMLButtonElement>(
      '[data-role="cluster-action-delete-button"]'
    );

    expect(actionMenu).not.toBeNull();
    expect(actionMenu?.classList.contains('hidden')).toBe(false);
    expect(deleteButton).not.toBeNull();

    deleteButton?.click();

    expect(
      store.getSnapshot().clusters.find((cluster) => cluster.id === 'cluster-1')
    ).toBeUndefined();
    expect(
      parent.querySelector(
        '[data-role="cluster-block"][data-cluster-id="cluster-1"]'
      )
    ).toBeNull();

    view.unmount();
    store.destroy();
  });

  it('opens a calendar context menu and creates a cluster at the clicked time', () => {
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(
      function mockGetBoundingClientRect(this: HTMLElement): DOMRect {
        if (
          this.dataset.role === 'calendar-column' &&
          this.dataset.dateKey === '2026-03-25'
        ) {
          return {
            x: 40,
            y: 100,
            width: 320,
            height: 24 * 56,
            top: 100,
            right: 360,
            bottom: 100 + 24 * 56,
            left: 40,
            toJSON: () => ({}),
          } as DOMRect;
        }

        return {
          x: 0,
          y: 0,
          width: 0,
          height: 0,
          top: 0,
          right: 0,
          bottom: 0,
          left: 0,
          toJSON: () => ({}),
        } as DOMRect;
      }
    );

    const store = new TimeClusteringStore(createRepository(createSnapshot()));
    const { view } = createView(store);
    const parent = document.createElement('div');
    document.body.appendChild(parent);

    view.mount(parent);

    const column = parent.querySelector<HTMLDivElement>(
      '[data-role="calendar-column"][data-date-key="2026-03-25"]'
    );
    expect(column).not.toBeNull();

    dispatchContextMenuEvent(column!, {
      clientX: 120,
      clientY: 100 + 56 * 7.5,
    });

    const contextMenu = parent.querySelector<HTMLDivElement>(
      '[data-role="calendar-context-menu"]'
    );
    const createButton = parent.querySelector<HTMLButtonElement>(
      '[data-role="calendar-context-create-button"]'
    );

    expect(contextMenu).not.toBeNull();
    expect(contextMenu?.classList.contains('hidden')).toBe(false);
    expect(createButton).not.toBeNull();

    const initialCount = store.getSnapshot().clusters.length;
    createButton?.click();

    expect(store.getSnapshot().clusters).toHaveLength(initialCount + 1);
    const createdCluster = store.getSnapshot().clusters.at(-1);
    expect(createdCluster?.title).toBe('New cluster');
    expect(createdCluster?.startAtIso).toBe(
      isoFromDateKeyMinute('2026-03-25', 7 * 60 + 30)
    );
    expect(createdCluster?.endAtIso).toBe(
      isoFromDateKeyMinute('2026-03-25', 9 * 60)
    );

    view.unmount();
    store.destroy();
  });

  it('creates a cluster when the user double clicks empty calendar space', () => {
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(
      function mockGetBoundingClientRect(this: HTMLElement): DOMRect {
        if (
          this.dataset.role === 'calendar-column' &&
          this.dataset.dateKey === '2026-03-25'
        ) {
          return {
            x: 40,
            y: 100,
            width: 320,
            height: 24 * 56,
            top: 100,
            right: 360,
            bottom: 100 + 24 * 56,
            left: 40,
            toJSON: () => ({}),
          } as DOMRect;
        }

        return {
          x: 0,
          y: 0,
          width: 0,
          height: 0,
          top: 0,
          right: 0,
          bottom: 0,
          left: 0,
          toJSON: () => ({}),
        } as DOMRect;
      }
    );

    const store = new TimeClusteringStore(createRepository(createSnapshot()));
    const { view } = createView(store);
    const parent = document.createElement('div');
    document.body.appendChild(parent);

    view.mount(parent);

    const column = parent.querySelector<HTMLDivElement>(
      '[data-role="calendar-column"][data-date-key="2026-03-25"]'
    );
    expect(column).not.toBeNull();

    const initialCount = store.getSnapshot().clusters.length;
    dispatchDoubleClickEvent(column!, {
      clientX: 120,
      clientY: 100 + 56 * 7.5,
    });

    expect(store.getSnapshot().clusters).toHaveLength(initialCount + 1);
    const createdCluster = store.getSnapshot().clusters.at(-1);
    expect(createdCluster?.title).toBe('New cluster');
    expect(createdCluster?.startAtIso).toBe(
      isoFromDateKeyMinute('2026-03-25', 7 * 60 + 30)
    );
    expect(createdCluster?.endAtIso).toBe(
      isoFromDateKeyMinute('2026-03-25', 9 * 60)
    );

    view.unmount();
    store.destroy();
  });

  it('preserves calendar scroll when creating a cluster from empty space', () => {
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation(
      (callback: FrameRequestCallback): number => {
        callback(0);
        return 1;
      }
    );
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(
      function mockGetBoundingClientRect(this: HTMLElement): DOMRect {
        if (
          this.dataset.role === 'calendar-column' &&
          this.dataset.dateKey === '2026-03-25'
        ) {
          return {
            x: 40,
            y: 100,
            width: 320,
            height: 24 * 56,
            top: 100,
            right: 360,
            bottom: 100 + 24 * 56,
            left: 40,
            toJSON: () => ({}),
          } as DOMRect;
        }

        return {
          x: 0,
          y: 0,
          width: 0,
          height: 0,
          top: 0,
          right: 0,
          bottom: 0,
          left: 0,
          toJSON: () => ({}),
        } as DOMRect;
      }
    );

    const store = new TimeClusteringStore(createRepository(createSnapshot()));
    const { view } = createView(store);
    const parent = document.createElement('div');
    document.body.appendChild(parent);

    view.mount(parent);

    const scrollContainer = parent.querySelector<HTMLDivElement>(
      '[data-role="calendar-scroll-container"]'
    );
    const column = parent.querySelector<HTMLDivElement>(
      '[data-role="calendar-column"][data-date-key="2026-03-25"]'
    );
    expect(scrollContainer).not.toBeNull();
    expect(column).not.toBeNull();

    scrollContainer!.scrollTop = 640;
    dispatchDoubleClickEvent(column!, {
      clientX: 120,
      clientY: 100 + 56 * 7.5,
    });

    const restoredScrollContainer = parent.querySelector<HTMLDivElement>(
      '[data-role="calendar-scroll-container"]'
    );
    expect(restoredScrollContainer?.scrollTop).toBe(640);

    view.unmount();
    store.destroy();
  });

  it('reopens the calendar context menu when right-clicking an existing cluster', () => {
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(
      function mockGetBoundingClientRect(this: HTMLElement): DOMRect {
        if (
          this.dataset.role === 'calendar-column' &&
          this.dataset.dateKey === '2026-03-25'
        ) {
          return {
            x: 40,
            y: 100,
            width: 320,
            height: 24 * 56,
            top: 100,
            right: 360,
            bottom: 100 + 24 * 56,
            left: 40,
            toJSON: () => ({}),
          } as DOMRect;
        }

        return {
          x: 0,
          y: 0,
          width: 0,
          height: 0,
          top: 0,
          right: 0,
          bottom: 0,
          left: 0,
          toJSON: () => ({}),
        } as DOMRect;
      }
    );

    const store = new TimeClusteringStore(createRepository(createSnapshot()));
    const { view } = createView(store);
    const parent = document.createElement('div');
    document.body.appendChild(parent);

    view.mount(parent);

    const column = parent.querySelector<HTMLDivElement>(
      '[data-role="calendar-column"][data-date-key="2026-03-25"]'
    );
    expect(column).not.toBeNull();

    dispatchContextMenuEvent(column!, {
      clientX: 120,
      clientY: 100 + 56 * 7.5,
    });
    parent
      .querySelector<HTMLButtonElement>(
        '[data-role="calendar-context-create-button"]'
      )
      ?.click();

    const createdClusterId = store.getSnapshot().clusters.at(-1)?.id;
    const createdBlock = parent.querySelector<HTMLDivElement>(
      `[data-role="cluster-block"][data-cluster-id="${createdClusterId}"]`
    );
    expect(createdBlock).not.toBeNull();

    dispatchContextMenuEvent(createdBlock!, {
      clientX: 120,
      clientY: 100 + 56 * 7.5,
    });

    const contextMenu = parent.querySelector<HTMLDivElement>(
      '[data-role="calendar-context-menu"]'
    );
    expect(contextMenu?.classList.contains('hidden')).toBe(false);

    view.unmount();
    store.destroy();
  });

  it('opens the cluster edit modal on double click and saves edits', () => {
    const store = new TimeClusteringStore(createRepository(createSnapshot()));
    const { view } = createView(store);
    const parent = document.createElement('div');
    document.body.appendChild(parent);

    view.mount(parent);

    let clusterBlock = parent.querySelector<HTMLDivElement>(
      '[data-role="cluster-block"][data-cluster-id="cluster-1"]'
    );
    expect(clusterBlock).not.toBeNull();

    dispatchPointerEvent(clusterBlock!, 'pointerdown', { clientY: 120 });
    dispatchPointerEvent(window, 'pointerup', { clientY: 120, buttons: 0 });

    vi.advanceTimersByTime(120);

    clusterBlock = parent.querySelector<HTMLDivElement>(
      '[data-role="cluster-block"][data-cluster-id="cluster-1"]'
    );
    expect(clusterBlock).not.toBeNull();

    dispatchPointerEvent(clusterBlock!, 'pointerdown', { clientY: 120 });
    dispatchPointerEvent(window, 'pointerup', { clientY: 120, buttons: 0 });

    const modal = document.body.querySelector<HTMLElement>(
      '[data-role="cluster-edit-modal"]'
    );
    const titleInput = document.body.querySelector<HTMLInputElement>(
      '[data-role="cluster-edit-title-input"]'
    );
    const descriptionInput = document.body.querySelector<HTMLTextAreaElement>(
      '[data-role="cluster-edit-description-input"]'
    );
    const startDateInput = document.body.querySelector<HTMLInputElement>(
      '[data-role="cluster-edit-start-date-input"]'
    );
    const startTimeInput = document.body.querySelector<HTMLInputElement>(
      '[data-role="cluster-edit-start-time-input"]'
    );
    const endDateInput = document.body.querySelector<HTMLInputElement>(
      '[data-role="cluster-edit-end-date-input"]'
    );
    const endTimeInput = document.body.querySelector<HTMLInputElement>(
      '[data-role="cluster-edit-end-time-input"]'
    );
    const recurrenceWeeklyOption =
      document.body.querySelector<HTMLButtonElement>(
        '[data-role="cluster-edit-recurrence-control"] button[title="Repeat this cluster every week on the same day and time."]'
      );
    const recurrenceDailyOption =
      document.body.querySelector<HTMLButtonElement>(
        '[data-role="cluster-edit-recurrence-control"] button[title="Repeat this cluster every day at the same time."]'
      );
    const recurrenceWeekdaysOption =
      document.body.querySelector<HTMLButtonElement>(
        '[data-role="cluster-edit-recurrence-control"] button[title="Repeat this cluster every weekday at the same time."]'
      );
    const recurrenceEndInput = document.body.querySelector<HTMLInputElement>(
      '[data-role="cluster-edit-recurrence-end-date-input"]'
    );
    const colorPicker = document.body.querySelector<HTMLElement>(
      '[data-role="cluster-edit-color-picker"]'
    );
    const roseColorOption = document.body.querySelector<HTMLButtonElement>(
      '[data-role="cluster-edit-color-picker"] [data-value="rose"]'
    );
    const saveButton = document.body.querySelector<HTMLButtonElement>(
      '[data-role="cluster-edit-save-button"]'
    );

    expect(modal).not.toBeNull();
    expect(titleInput?.value).toBe('Deep work');
    expect(descriptionInput?.value).toBe('');
    expect(startDateInput?.value).toBe('2026-03-25');
    expect(startTimeInput?.value).toBe('09:00');
    expect(endDateInput?.value).toBe('2026-03-25');
    expect(endTimeInput?.value).toBe('10:30');
    expect(recurrenceDailyOption).not.toBeNull();
    expect(recurrenceWeekdaysOption).not.toBeNull();
    expect(recurrenceEndInput?.value).toBe('');
    expect(colorPicker).not.toBeNull();
    expect(
      document.body.querySelector(
        '[data-role="cluster-edit-color-picker"] [data-value="blue"][data-selected="true"]'
      )
    ).not.toBeNull();

    if (titleInput) {
      titleInput.value = 'Updated cluster';
      titleInput.dispatchEvent(new Event('input', { bubbles: true }));
    }
    if (descriptionInput) {
      descriptionInput.value =
        'A longer note that should stay inside the edit modal only.';
      descriptionInput.dispatchEvent(new Event('input', { bubbles: true }));
    }
    if (startDateInput) {
      startDateInput.value = '2026-03-25';
      startDateInput.dispatchEvent(new Event('change', { bubbles: true }));
    }
    if (startTimeInput) {
      startTimeInput.value = '10:15';
      startTimeInput.dispatchEvent(new Event('change', { bubbles: true }));
    }
    if (endDateInput) {
      endDateInput.value = '2026-03-25';
      endDateInput.dispatchEvent(new Event('change', { bubbles: true }));
    }
    if (endTimeInput) {
      endTimeInput.value = '11:45';
      endTimeInput.dispatchEvent(new Event('change', { bubbles: true }));
    }
    recurrenceWeeklyOption?.click();
    const weeklyThursdayButton = document.body.querySelector<HTMLButtonElement>(
      '[data-role="cluster-edit-weekday-button"][data-weekday="4"]'
    );
    weeklyThursdayButton?.click();
    if (recurrenceEndInput) {
      recurrenceEndInput.value = '2026-04-30';
      recurrenceEndInput.dispatchEvent(new Event('change', { bubbles: true }));
    }
    roseColorOption?.click();
    saveButton?.click();

    const cluster = getCluster(store, 'cluster-1');
    expect(cluster.title).toBe('Updated cluster');
    expect(cluster.description).toBe(
      'A longer note that should stay inside the edit modal only.'
    );
    expect(cluster.colorToken).toBe('rose');
    expect(cluster.recurrence).toBe('weekly');
    expect(cluster.recurrenceEndDateKey).toBe('2026-04-30');
    expect(cluster.recurrenceWeekdays).toEqual([3, 4]);
    expect(
      getClusterSegment(store, '2026-03-25', 'cluster-1').startMinute
    ).toBe(10 * 60 + 15);
    expect(getClusterSegment(store, '2026-03-25', 'cluster-1').endMinute).toBe(
      11 * 60 + 45
    );
    expect(
      document.body.querySelector('[data-role="cluster-edit-modal"]')
    ).toBeNull();
    const updatedBlock = parent.querySelector<HTMLElement>(
      '[data-role="cluster-block"][data-cluster-id="cluster-1"]'
    );
    expect(updatedBlock?.textContent).not.toContain(
      'A longer note that should stay inside the edit modal only.'
    );

    view.unmount();
    store.destroy();
  });

  it('moves a cluster in 15-minute increments when dragged', () => {
    const store = new TimeClusteringStore(createRepository(createSnapshot()));
    const { view } = createView(store);
    const parent = document.createElement('div');
    document.body.appendChild(parent);

    view.mount(parent);

    const clusterBlock = parent.querySelector<HTMLDivElement>(
      '[data-role="cluster-block"][data-cluster-id="cluster-1"]'
    );
    expect(clusterBlock).not.toBeNull();

    dispatchPointerEvent(clusterBlock!, 'pointerdown', { clientY: 120 });
    dispatchPointerEvent(window, 'pointermove', { clientY: 134 });
    dispatchPointerEvent(window, 'pointerup', {
      clientY: 134,
      buttons: 0,
    });

    const segment = getClusterSegment(store, '2026-03-25', 'cluster-1');
    expect(segment.startMinute).toBe(9 * 60 + 15);
    expect(segment.endMinute).toBe(10 * 60 + 45);

    view.unmount();
    store.destroy();
  });

  it('moves a cluster to another day in fullscreen week mode when dragged horizontally', () => {
    const weekDateKeys = [
      '2026-03-23',
      '2026-03-24',
      '2026-03-25',
      '2026-03-26',
      '2026-03-27',
      '2026-03-28',
      '2026-03-29',
    ];
    const store = new TimeClusteringStore(
      createRepository(
        createSnapshot({
          selectedDateKey: '2026-03-23',
          weekAnchorDateKey: '2026-03-23',
        })
      )
    );
    const { view } = createView(store, 'fullscreen');
    const parent = document.createElement('div');
    document.body.appendChild(parent);

    mockWeekColumnRects(weekDateKeys);
    view.mount(parent);

    const clusterBlock = parent.querySelector<HTMLDivElement>(
      '[data-role="cluster-block"][data-cluster-id="cluster-1"][data-date-key="2026-03-25"]'
    );
    expect(clusterBlock).not.toBeNull();

    dispatchPointerEvent(clusterBlock!, 'pointerdown', {
      clientX: 250,
      clientY: 520,
    });
    dispatchPointerEvent(window, 'pointermove', {
      clientX: 350,
      clientY: 520,
    });

    expect(
      parent.querySelector(
        '[data-role="cluster-block"][data-cluster-id="cluster-1"][data-date-key="2026-03-26"]'
      )
    ).not.toBeNull();
    expect(
      parent.querySelector(
        '[data-role="cluster-block"][data-cluster-id="cluster-1"][data-date-key="2026-03-25"]'
      )
    ).toBeNull();

    dispatchPointerEvent(window, 'pointerup', {
      clientX: 350,
      clientY: 520,
      buttons: 0,
    });

    expect(
      buildTimeClusterSegmentsForDate('2026-03-25', [
        getCluster(store, 'cluster-1'),
      ])
    ).toHaveLength(0);
    expect(
      getClusterSegment(store, '2026-03-26', 'cluster-1').startMinute
    ).toBe(9 * 60);
    expect(getClusterSegment(store, '2026-03-26', 'cluster-1').endMinute).toBe(
      10 * 60 + 30
    );

    view.unmount();
    store.destroy();
  });

  it('resizes a selected cluster from the top handle in 15-minute increments', () => {
    const store = new TimeClusteringStore(createRepository(createSnapshot()));
    const { view } = createView(store);
    const parent = document.createElement('div');
    document.body.appendChild(parent);

    view.mount(parent);

    const clusterBlock = parent.querySelector<HTMLDivElement>(
      '[data-role="cluster-block"][data-cluster-id="cluster-1"]'
    );
    expect(clusterBlock).not.toBeNull();

    dispatchPointerEvent(clusterBlock!, 'pointerdown', { clientY: 120 });
    dispatchPointerEvent(window, 'pointerup', { clientY: 120, buttons: 0 });

    const topHandle = parent.querySelector<HTMLButtonElement>(
      '[data-role="cluster-resize-handle"][data-edge="start"]'
    );
    expect(topHandle).not.toBeNull();

    dispatchPointerEvent(topHandle!, 'pointerdown', { clientY: 120 });
    dispatchPointerEvent(window, 'pointermove', { clientY: 134 });
    dispatchPointerEvent(window, 'pointerup', {
      clientY: 134,
      buttons: 0,
    });

    const segment = getClusterSegment(store, '2026-03-25', 'cluster-1');
    expect(segment.startMinute).toBe(9 * 60 + 15);
    expect(segment.endMinute).toBe(10 * 60 + 30);

    view.unmount();
    store.destroy();
  });

  it('resizes a selected cluster from the bottom handle in 15-minute increments', () => {
    const store = new TimeClusteringStore(createRepository(createSnapshot()));
    const { view } = createView(store);
    const parent = document.createElement('div');
    document.body.appendChild(parent);

    view.mount(parent);

    const clusterBlock = parent.querySelector<HTMLDivElement>(
      '[data-role="cluster-block"][data-cluster-id="cluster-1"]'
    );
    expect(clusterBlock).not.toBeNull();

    dispatchPointerEvent(clusterBlock!, 'pointerdown', { clientY: 120 });
    dispatchPointerEvent(window, 'pointerup', { clientY: 120, buttons: 0 });

    const bottomHandle = parent.querySelector<HTMLButtonElement>(
      '[data-role="cluster-resize-handle"][data-edge="end"]'
    );
    expect(bottomHandle).not.toBeNull();

    dispatchPointerEvent(bottomHandle!, 'pointerdown', { clientY: 120 });
    dispatchPointerEvent(window, 'pointermove', { clientY: 134 });
    dispatchPointerEvent(window, 'pointerup', {
      clientY: 134,
      buttons: 0,
    });

    const segment = getClusterSegment(store, '2026-03-25', 'cluster-1');
    expect(segment.startMinute).toBe(9 * 60);
    expect(segment.endMinute).toBe(10 * 60 + 45);

    view.unmount();
    store.destroy();
  });

  it('renders overnight clusters across both days and keeps handles on true interval edges', () => {
    const store = new TimeClusteringStore(
      createRepository(
        createSnapshot({
          clusters: [
            createCluster({
              id: 'cluster-sleep',
              title: 'Sleep',
              colorToken: 'indigo',
              startDateKey: '2026-03-25',
              startMinute: 22 * 60 + 30,
              endDateKey: '2026-03-26',
              endMinute: 6 * 60 + 45,
            }),
          ],
        })
      )
    );
    const { view } = createView(store);
    const parent = document.createElement('div');
    document.body.appendChild(parent);

    view.mount(parent);

    let block = parent.querySelector<HTMLDivElement>(
      '[data-role="cluster-block"][data-cluster-id="cluster-sleep"]'
    );
    expect(block?.style.top).toBe('1260px');
    expect(block?.style.height).toBe('84px');

    dispatchPointerEvent(block!, 'pointerdown', { clientY: 1260 });
    dispatchPointerEvent(window, 'pointerup', { clientY: 1260, buttons: 0 });

    let handles = Array.from(
      parent.querySelectorAll<HTMLButtonElement>(
        '[data-role="cluster-resize-handle"]'
      )
    );
    expect(handles).toHaveLength(1);
    expect(handles[0]?.dataset.edge).toBe('start');

    const nextDayButton = parent.querySelector<HTMLButtonElement>(
      '[data-role="day-switch-button"][data-date-key="2026-03-26"]'
    );
    nextDayButton?.click();

    block = parent.querySelector<HTMLDivElement>(
      '[data-role="cluster-block"][data-cluster-id="cluster-sleep"]'
    );
    expect(block?.style.top).toBe('0px');
    expect(block?.style.height).toBe('378px');

    handles = Array.from(
      parent.querySelectorAll<HTMLButtonElement>(
        '[data-role="cluster-resize-handle"]'
      )
    );
    expect(handles).toHaveLength(1);
    expect(handles[0]?.dataset.edge).toBe('end');

    view.unmount();
    store.destroy();
  });

  it('renders the period switcher above the day switcher in docked day mode', () => {
    const store = new TimeClusteringStore(createRepository(createSnapshot()));
    const { view } = createView(store);
    const parent = document.createElement('div');
    document.body.appendChild(parent);

    view.mount(parent);

    const periodSwitcher = parent.querySelector<HTMLElement>(
      '[data-role="period-switcher"]'
    );
    const daySwitcher = parent.querySelector<HTMLElement>(
      '[data-role="day-switcher"]'
    );
    const viewModeSwitcher = parent.querySelector<HTMLElement>(
      '[data-role="view-mode-switcher"]'
    );
    const timeClusteringMenu = parent.querySelector<HTMLElement>(
      '[data-role="time-clustering-menu"]'
    );
    const navigationTopRow = parent.querySelector<HTMLElement>(
      '[data-role="time-clustering-header-top-row"]'
    );
    const navigationBottomRow = parent.querySelector<HTMLElement>(
      '[data-role="time-clustering-header-period-row"]'
    );
    const headerTopBlock = parent.querySelector<HTMLElement>(
      '[data-role="time-clustering-header-top-block"]'
    );
    const headerCalendarBlock = parent.querySelector<HTMLElement>(
      '[data-role="time-clustering-header-calendar-block"]'
    );
    const navigationStart = viewModeSwitcher?.parentElement;
    const navigationActions = timeClusteringMenu?.parentElement;

    expect(headerTopBlock?.firstElementChild).toBe(navigationTopRow);
    expect(headerCalendarBlock?.firstElementChild).toBe(navigationBottomRow);
    expect(headerCalendarBlock?.lastElementChild).toBe(daySwitcher);
    expect(periodSwitcher).not.toBeNull();
    expect(navigationBottomRow?.contains(periodSwitcher ?? null)).toBe(true);
    expect(navigationTopRow?.contains(viewModeSwitcher ?? null)).toBe(true);
    expect(navigationTopRow?.contains(timeClusteringMenu ?? null)).toBe(true);
    expect(headerTopBlock).not.toBe(headerCalendarBlock);
    expect(daySwitcher?.classList.contains('hidden')).toBe(false);
    expect(viewModeSwitcher).not.toBeNull();
    expect(timeClusteringMenu).not.toBeNull();
    expect(navigationTopRow?.className).toContain('justify-between');
    expect(navigationBottomRow?.className).toContain('justify-center');
    expect(headerTopBlock?.className).toContain('px-5');
    expect(headerCalendarBlock?.className).toContain('px-3');
    expect(navigationStart?.contains(viewModeSwitcher ?? null)).toBe(true);
    expect(navigationStart).not.toBe(navigationActions);
    expect(navigationActions?.className).toContain('gap-1.5');
    expect(navigationActions?.className).not.toContain('rounded-xl');
    expect(
      daySwitcher?.querySelectorAll('[data-role="day-switch-button"]')
    ).toHaveLength(7);

    view.unmount();
    store.destroy();
  });

  it('renders close and layout toggle buttons in the header switcher', () => {
    const store = new TimeClusteringStore(createRepository(createSnapshot()));
    const { view } = createView(store);
    const parent = document.createElement('div');
    document.body.appendChild(parent);

    view.mount(parent);

    const closeButton = parent.querySelector<HTMLButtonElement>(
      '[data-role="view-mode-button"][data-mode="close"]'
    );
    const layoutToggleButton = parent.querySelector<HTMLButtonElement>(
      '[data-role="view-mode-button"][data-mode="layout-toggle"]'
    );

    expect(closeButton).not.toBeNull();
    expect(layoutToggleButton).not.toBeNull();
    expect(closeButton?.dataset.selected).toBe('true');
    expect(closeButton?.getAttribute('aria-pressed')).toBe('true');
    expect(layoutToggleButton?.dataset.selected).toBe('false');
    expect(layoutToggleButton?.getAttribute('aria-pressed')).toBe('false');
    expect(closeButton?.querySelector('span')?.className).toContain('sr-only');
    expect(layoutToggleButton?.querySelector('span')?.className).toContain(
      'sr-only'
    );

    view.unmount();
    store.destroy();
  });

  it('moves the selected day by one day from the docked period navigation', () => {
    const store = new TimeClusteringStore(createRepository(createSnapshot()));
    const { view } = createView(store);
    const parent = document.createElement('div');
    document.body.appendChild(parent);

    view.mount(parent);

    const periodLabel = parent.querySelector<HTMLElement>(
      '[data-role="period-label"]'
    );
    const initialPeriodLabel = periodLabel?.textContent;
    const nextDayButton = parent.querySelector<HTMLButtonElement>(
      '[data-role="period-next-button"]'
    );

    nextDayButton?.click();

    expect(store.getSnapshot().selectedDateKey).toBe('2026-03-26');
    expect(store.getSnapshot().weekAnchorDateKey).toBe('2026-03-26');
    expect(periodLabel?.textContent).not.toBe(initialPeriodLabel);

    const selectedButton = parent.querySelector<HTMLButtonElement>(
      '[data-role="day-switch-button"][data-date-key="2026-03-26"]'
    );
    expect(selectedButton).not.toBeNull();
    expect(selectedButton?.className).toContain('bg-primary-subtle');

    view.unmount();
    store.destroy();
  });

  it('jumps to today from the header menu', () => {
    const store = new TimeClusteringStore(
      createRepository(
        createSnapshot({
          selectedDateKey: '2026-03-27',
          weekAnchorDateKey: '2026-03-27',
        })
      )
    );
    const { view } = createView(store);
    const parent = document.createElement('div');
    document.body.appendChild(parent);

    view.mount(parent);

    const menuButton = parent.querySelector<HTMLButtonElement>(
      '[data-role="time-clustering-menu-button"]'
    );
    menuButton?.click();

    const todayAction = Array.from(
      parent.querySelectorAll<HTMLButtonElement>('button')
    ).find((button) => button.textContent?.trim() === 'Go to today');
    todayAction?.click();

    expect(store.getSnapshot().selectedDateKey).toBe('2026-03-25');
    expect(store.getSnapshot().weekAnchorDateKey).toBe('2026-03-25');

    view.unmount();
    store.destroy();
  });

  it('shows and hides overlap warnings from the header menu toggle', () => {
    const store = new TimeClusteringStore(
      createRepository(
        createSnapshot({
          lastWarnings: [
            {
              type: 'time-collision',
              sourceClusterId: 'cluster-1',
              targetClusterId: 'cluster-2',
            },
          ],
        })
      )
    );
    const { view } = createView(store);
    const parent = document.createElement('div');
    document.body.appendChild(parent);

    view.mount(parent);

    const warningBanner = parent.querySelector<HTMLElement>(
      '[data-role="warning-banner"]'
    );
    expect(warningBanner?.classList.contains('hidden')).toBe(false);

    const menuButton = parent.querySelector<HTMLButtonElement>(
      '[data-role="time-clustering-menu-button"]'
    );
    menuButton?.click();

    const overlapToggle = parent.querySelector<HTMLInputElement>(
      '[role="switch"][aria-label="Overlap warnings"]'
    );
    overlapToggle?.click();
    expect(warningBanner?.classList.contains('hidden')).toBe(true);

    const overlapToggleAfterHide = parent.querySelector<HTMLInputElement>(
      '[role="switch"][aria-label="Overlap warnings"]'
    );
    overlapToggleAfterHide?.click();
    expect(warningBanner?.classList.contains('hidden')).toBe(false);

    view.unmount();
    store.destroy();
  });

  it('respects persisted overlap warning visibility on initial render', () => {
    const store = new TimeClusteringStore(
      createRepository(
        createSnapshot({
          lastWarnings: [
            {
              type: 'time-collision',
              sourceClusterId: 'cluster-1',
              targetClusterId: 'cluster-2',
            },
          ],
        })
      )
    );
    const { view } = createView(store, 'docked-left', false);
    const parent = document.createElement('div');
    document.body.appendChild(parent);

    view.mount(parent);

    const warningBanner = parent.querySelector<HTMLElement>(
      '[data-role="warning-banner"]'
    );
    expect(warningBanner?.classList.contains('hidden')).toBe(true);

    view.unmount();
    store.destroy();
  });

  it('renders seven day columns in week mode and keeps the new navigation visible', () => {
    const store = new TimeClusteringStore(
      createRepository(
        createSnapshot({
          selectedDateKey: '2026-03-23',
          weekAnchorDateKey: '2026-03-23',
        })
      )
    );
    const { view } = createView(store, 'fullscreen');
    const parent = document.createElement('div');
    document.body.appendChild(parent);

    view.mount(parent);

    const closeButton = parent.querySelector<HTMLButtonElement>(
      '[data-role="view-mode-button"][data-mode="close"]'
    );
    const layoutToggleButton = parent.querySelector<HTMLButtonElement>(
      '[data-role="view-mode-button"][data-mode="layout-toggle"]'
    );
    const periodSwitcher = parent.querySelector<HTMLDivElement>(
      '[data-role="period-switcher"]'
    );
    expect(closeButton).not.toBeNull();
    expect(layoutToggleButton).not.toBeNull();
    expect(closeButton?.dataset.selected).toBe('true');
    expect(layoutToggleButton?.dataset.selected).toBe('false');
    expect(layoutToggleButton?.getAttribute('aria-pressed')).toBe('true');
    expect(periodSwitcher).not.toBeNull();

    const weekCalendarHeader = parent.querySelector<HTMLDivElement>(
      '[data-role="week-calendar-header"]'
    );
    expect(weekCalendarHeader).not.toBeNull();
    expect(weekCalendarHeader?.className).toContain('sticky');
    expect(weekCalendarHeader?.className).toContain('top-0');

    const dayColumns = parent.querySelectorAll(
      '[data-role="calendar-day-column"]'
    );
    expect(dayColumns).toHaveLength(7);
    const currentTimeIndicators = parent.querySelectorAll(
      '[data-role="week-columns-grid"] > [data-role="current-time-indicator"]'
    );
    expect(currentTimeIndicators).toHaveLength(1);
    expect(
      parent.querySelectorAll(
        '[data-role="calendar-day-column"] [data-role="current-time-indicator"]'
      )
    ).toHaveLength(0);
    const weekIndicator = parent.querySelector<HTMLElement>(
      '[data-role="week-columns-grid"] > [data-role="current-time-indicator"]'
    );
    expect(weekIndicator?.dataset.variant).toBe('week');
    expect(
      weekIndicator?.querySelector('[data-role="current-time-indicator-dot"]')
    ).not.toBeNull();
    expect(
      weekIndicator?.querySelector<HTMLElement>(
        '[data-role="current-time-indicator-line"]'
      )?.style.backgroundSize
    ).toBe('20px 2px');
    expect(
      weekIndicator?.querySelector<HTMLElement>(
        '[data-role="current-time-indicator-today-segment"]'
      )?.style.left
    ).toBe(`${(100 / 7) * 2}%`);
    const weekDayHeaders = parent.querySelectorAll(
      '[data-role="week-day-header"]'
    );
    expect(weekDayHeaders).toHaveLength(7);
    expect(
      Array.from(weekDayHeaders).every(
        (element) => element.tagName === 'BUTTON'
      )
    ).toBe(true);
    expect(
      Array.from(weekDayHeaders).every(
        (element) =>
          !element.textContent?.includes('Day') &&
          !element.textContent?.includes('Today')
      )
    ).toBe(true);

    const todayHeader = Array.from(weekDayHeaders).find((element) =>
      element.textContent?.includes('25')
    );
    expect(todayHeader).toBeDefined();
    expect(
      Array.from(todayHeader?.querySelectorAll('p') ?? []).every((node) =>
        node.className.includes('text-primary')
      )
    ).toBe(true);
    expect(
      todayHeader?.querySelector('[data-role="week-day-today-marker"]')
    ).not.toBeNull();

    const mondayHeader = Array.from(weekDayHeaders).find((element) =>
      element.textContent?.includes('23')
    );
    expect(mondayHeader).toBeDefined();
    expect(mondayHeader?.getAttribute('data-selected')).toBe('true');

    const todayColumn = parent.querySelector(
      '[data-role="calendar-day-column"][data-date-key="2026-03-25"]'
    ) as HTMLDivElement | null;
    const mondayColumn = parent.querySelector(
      '[data-role="calendar-day-column"][data-date-key="2026-03-23"]'
    ) as HTMLDivElement | null;
    expect(todayColumn?.className).toContain('bg-info-subtle/40');
    expect(mondayColumn?.className).toContain('bg-surface-muted');

    view.unmount();
    store.destroy();
  });

  it('keeps week navigation step buttons compact so the controls stay close together', () => {
    const store = new TimeClusteringStore(
      createRepository(
        createSnapshot({
          selectedDateKey: '2026-03-23',
          weekAnchorDateKey: '2026-03-23',
        })
      )
    );
    const { view } = createView(store, 'fullscreen');
    const parent = document.createElement('div');
    document.body.appendChild(parent);

    view.mount(parent);

    const previousButton = parent.querySelector<HTMLButtonElement>(
      '[data-role="period-previous-button"]'
    );
    const nextButton = parent.querySelector<HTMLButtonElement>(
      '[data-role="period-next-button"]'
    );

    expect(previousButton?.style.width).toBe('24px');
    expect(nextButton?.style.width).toBe('24px');

    view.unmount();
    store.destroy();
  });

  it('shows a today marker in the day switcher for the current date', () => {
    const store = new TimeClusteringStore(createRepository(createSnapshot()));
    const { view } = createView(store);
    const parent = document.createElement('div');
    document.body.appendChild(parent);

    view.mount(parent);

    const todayButton = parent.querySelector<HTMLButtonElement>(
      '[data-role="day-switch-button"][data-date-key="2026-03-25"]'
    );
    expect(todayButton).not.toBeNull();
    const todayMarker = todayButton?.querySelector<HTMLElement>(
      '[data-role="calendar-day-chip-today-marker"]'
    );
    expect(todayMarker).not.toBeNull();
    expect(todayMarker?.className).toContain('absolute');
    expect(todayMarker?.className).toContain('bottom-0');

    view.unmount();
    store.destroy();
  });

  it('anchors today markers to the bottom edge in both compact and week headers', () => {
    const store = new TimeClusteringStore(
      createRepository(
        createSnapshot({
          selectedDateKey: '2026-03-25',
          weekAnchorDateKey: '2026-03-23',
        })
      )
    );
    const { view } = createView(store, 'fullscreen');
    const parent = document.createElement('div');
    document.body.appendChild(parent);

    view.mount(parent);

    const weekHeaderMarker = parent.querySelector<HTMLElement>(
      '[data-role="week-day-today-marker"]'
    );
    expect(weekHeaderMarker).not.toBeNull();
    expect(weekHeaderMarker?.className).toContain('absolute');
    expect(weekHeaderMarker?.className).toContain('bottom-0');
    expect(weekHeaderMarker?.className).toContain('left-3');

    view.setLayoutMode('docked-left');

    const dayChipMarker = parent.querySelector<HTMLElement>(
      '[data-role="calendar-day-chip-today-marker"]'
    );
    expect(dayChipMarker).not.toBeNull();
    expect(dayChipMarker?.className).toContain('absolute');
    expect(dayChipMarker?.className).toContain('bottom-0');
    expect(dayChipMarker?.className).toContain('left-1/2');

    view.unmount();
    store.destroy();
  });

  it('uses the inline period date input instead of opening a jump modal', () => {
    const store = new TimeClusteringStore(
      createRepository(
        createSnapshot({
          selectedDateKey: '2026-03-23',
          weekAnchorDateKey: '2026-03-23',
        })
      )
    );
    const { view } = createView(store, 'fullscreen');
    const parent = document.createElement('div');
    document.body.appendChild(parent);

    view.mount(parent);

    const trigger = parent.querySelector<HTMLButtonElement>(
      '[data-role="period-current-surface"]'
    );
    const dateInput = parent.querySelector<HTMLInputElement>(
      '[data-role="period-date-input"]'
    );

    expect(trigger).not.toBeNull();
    expect(dateInput?.value).toBe('2026-03-23');

    if (dateInput) {
      dateInput.value = '2026-06-17';
      dateInput.dispatchEvent(new Event('change', { bubbles: true }));
    }

    expect(store.getSnapshot().selectedDateKey).toBe('2026-06-17');
    expect(store.getSnapshot().weekAnchorDateKey).toBe('2026-06-17');

    view.unmount();
    store.destroy();
  });

  it('closes from the left button and toggles layout from the right button', () => {
    const store = new TimeClusteringStore(createRepository(createSnapshot()));
    const { view, onLayoutModeChange } = createView(store);
    const parent = document.createElement('div');
    document.body.appendChild(parent);
    const toggleEvents: CustomEvent[] = [];
    const handleToggle = (event: Event) => {
      toggleEvents.push(event as CustomEvent);
    };
    window.addEventListener(TIME_CLUSTERING_TOGGLE_REQUEST_EVENT, handleToggle);

    try {
      view.mount(parent);

      const initialWeekColumns = parent.querySelectorAll(
        '[data-role="calendar-day-column"]'
      );
      expect(initialWeekColumns).toHaveLength(0);
      expect(parent.querySelector('[data-role="day-calendar"]')).not.toBeNull();

      const layoutToggleButton = parent.querySelector<HTMLButtonElement>(
        '[data-role="view-mode-button"][data-mode="layout-toggle"]'
      );
      layoutToggleButton?.click();

      expect(onLayoutModeChange).toHaveBeenCalledWith('fullscreen');
      expect(
        parent.querySelectorAll('[data-role="calendar-day-column"]')
      ).toHaveLength(7);

      layoutToggleButton?.click();

      expect(onLayoutModeChange).toHaveBeenLastCalledWith('docked-left');
      expect(parent.querySelector('[data-role="day-calendar"]')).not.toBeNull();

      const closeButton = parent.querySelector<HTMLButtonElement>(
        '[data-role="view-mode-button"][data-mode="close"]'
      );
      closeButton?.click();

      expect(toggleEvents).toHaveLength(1);
      expect(toggleEvents[0]?.detail).toEqual({ open: false });
    } finally {
      window.removeEventListener(
        TIME_CLUSTERING_TOGGLE_REQUEST_EVENT,
        handleToggle
      );
      view.unmount();
      store.destroy();
    }
  });

  it('preserves vertical calendar scroll when toggling between day and week layouts', () => {
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation(
      (callback: FrameRequestCallback): number => {
        callback(0);
        return 1;
      }
    );
    const store = new TimeClusteringStore(createRepository(createSnapshot()));
    const { view } = createView(store);
    const parent = document.createElement('div');
    document.body.appendChild(parent);

    view.mount(parent);

    const layoutToggleButton = parent.querySelector<HTMLButtonElement>(
      '[data-role="view-mode-button"][data-mode="layout-toggle"]'
    );
    const dayScrollContainer = parent.querySelector<HTMLDivElement>(
      '[data-role="calendar-scroll-container"]'
    );
    expect(dayScrollContainer).not.toBeNull();

    dayScrollContainer!.scrollTop = 640;
    layoutToggleButton?.click();

    const weekScrollContainer = parent.querySelector<HTMLDivElement>(
      '[data-role="calendar-scroll-container"]'
    );
    expect(weekScrollContainer?.scrollTop).toBe(640);

    parent
      .querySelector<HTMLButtonElement>(
        '[data-role="view-mode-button"][data-mode="layout-toggle"]'
      )
      ?.click();

    const restoredDayScrollContainer = parent.querySelector<HTMLDivElement>(
      '[data-role="calendar-scroll-container"]'
    );
    expect(restoredDayScrollContainer?.scrollTop).toBe(640);

    view.unmount();
    store.destroy();
  });

  it('switches the selected day when clicking a week header without changing layout', () => {
    const store = new TimeClusteringStore(
      createRepository(
        createSnapshot({
          selectedDateKey: '2026-03-23',
          weekAnchorDateKey: '2026-03-23',
        })
      )
    );
    const { view, onLayoutModeChange } = createView(store, 'fullscreen');
    const parent = document.createElement('div');
    document.body.appendChild(parent);

    view.mount(parent);

    const thursdayHeader = parent.querySelector<HTMLDivElement>(
      '[data-role="week-day-header"][data-date-key="2026-03-26"]'
    );

    expect(thursdayHeader?.tagName).toBe('BUTTON');
    thursdayHeader?.click();

    expect(store.getSnapshot().selectedDateKey).toBe('2026-03-26');
    expect(onLayoutModeChange).not.toHaveBeenCalled();
    expect(parent.querySelector('[data-role="week-calendar"]')).not.toBeNull();

    view.unmount();
    store.destroy();
  });
});
