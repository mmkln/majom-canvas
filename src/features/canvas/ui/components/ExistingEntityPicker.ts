import type { Observable, Subscription } from 'rxjs';
import {
  EXISTING_PICKER_EVENT_NAMES,
  emitExistingPickerDragEnded,
  emitExistingPickerDragMoved,
  emitExistingPickerDragStarted,
  type ExistingPickerDropCompletedDetail,
  type ExistingPickerItemForKind,
  type ExistingPickerKind,
} from '../events/existingPickerEvents.ts';
import {
  createDivider,
  createIconButton,
  createInput,
  createSurface,
  createTextButton,
} from '../primitives/index.ts';
import { createIcon, type IconName } from '../icons.ts';
import { OverlayController } from '../../../../ui-lib/src/services/OverlayController.ts';
import { AppRuntime, createAppRuntime } from '../../../../app-runtime/index.ts';

export type ExistingPickerPage<TItem> = {
  items: TItem[];
  hasMore: boolean;
};

export type ExistingEntityPickerOpenOptions<TItem> = {
  sceneX: number;
  sceneY: number;
  onPick: (item: TItem, sceneX: number, sceneY: number) => void;
  isOnCanvas: (item: TItem) => boolean;
  canvasChanges?: Observable<unknown>;
};

export type ExistingEntityPickerControlsApi<TItem> = {
  runtime: AppRuntime;
  controlsHost: HTMLDivElement;
  list: HTMLDivElement;
  reload: (options?: { term?: string }) => void;
};

type ExistingEntityPickerStateCard = {
  title: string;
  subtitle: string;
};

type ExistingEntityPickerStateContext<TItem> = {
  term: string;
  items: TItem[];
};

type ExistingEntityPickerConfig<TItem, TKind extends ExistingPickerKind> = {
  dragKind: TKind;
  searchMode?: 'internal' | 'external';
  getTitle: (item: TItem) => string;
  getDescription?: (item: TItem) => string | null | undefined;
  getStatus?: (item: TItem) => unknown;
  formatStatusLabel?: (status: unknown, runtime: AppRuntime) => string;
  getStatusChipPalette?: (status: unknown) => string;
  getPriority?: (item: TItem) => unknown;
  getUpdatedAt?: (item: TItem) => unknown;
  onCanvasLabel?: string;
  addLabel?: string;
  findLabel?: string;
  getEmptyState?: (
    context: ExistingEntityPickerStateContext<TItem>
  ) => ExistingEntityPickerStateCard | null;
  getLoadErrorState?: (
    context: ExistingEntityPickerStateContext<TItem>
  ) => ExistingEntityPickerStateCard | null;
  onOpenControls?: (
    api: ExistingEntityPickerControlsApi<TItem>
  ) => void | (() => void);
};

export class ExistingEntityPicker<
  TKind extends ExistingPickerKind,
  TItem extends ExistingPickerItemForKind<TKind>,
> {
  private backdrop: HTMLDivElement | null = null;
  private container: HTMLDivElement | null = null;
  private header: HTMLDivElement | null = null;
  private titleEl: HTMLDivElement | null = null;
  private subtitleEl: HTMLDivElement | null = null;
  private closeBtn: HTMLButtonElement | null = null;
  private searchField: HTMLElement | null = null;
  private searchInput: HTMLInputElement | null = null;
  private controlsHost: HTMLDivElement | null = null;
  private list: HTMLDivElement | null = null;
  private footerDivider: HTMLDivElement | null = null;
  private footer: HTMLDivElement | null = null;
  private compactPanel: HTMLDivElement | null = null;
  private listScrollHandler: ((event: Event) => void) | null = null;
  private dropCompletedHandler: ((event: Event) => void) | null = null;
  private backdropCloseHandler: ((event: MouseEvent) => void) | null = null;
  private searchDebounce: number | null = null;
  private loadSubscription: Subscription | null = null;
  private canvasChangesSubscription: Subscription | null = null;
  private disposeRuntimeSubscription: (() => void) | null = null;
  private requestToken = 0;
  private isLoading = false;
  private loadMoreError = false;
  private currentTerm = '';
  private currentPage = 0;
  private hasMore = false;
  private items: TItem[] = [];
  private activeOptions: ExistingEntityPickerOpenOptions<TItem> | null = null;
  private pickerDragActive = false;
  private pendingDropCompleted = false;
  private viewMode: 'full' | 'mini' = 'full';
  private suppressPickUntilTs = 0;
  private mobilePresentation = false;
  private activePointerDrag: {
    item: TItem;
    title: string;
    pointerId: number;
    started: boolean;
    lastClientX: number;
    lastClientY: number;
    cleanup: () => void;
  } | null = null;
  private readonly pickSuppressionMs = 180;
  private readonly dragStartThresholdPx = 6;
  private readonly overlayController = new OverlayController({
    intent: 'picker',
    source: 'ExistingEntityPicker',
  });
  private compactTitleEl: HTMLDivElement | null = null;
  private compactHintEl: HTMLDivElement | null = null;
  private compactExpandBtn: HTMLButtonElement | null = null;
  private compactCloseBtn: HTMLButtonElement | null = null;
  private controlsCleanup: (() => void) | null = null;

  constructor(
    private readonly loadItemsPage: (
      term: string,
      page: number,
      pageSize: number
    ) => Observable<ExistingPickerPage<TItem>>,
    private readonly config: ExistingEntityPickerConfig<TItem, TKind>,
    private readonly pageSize: number = 30,
    private readonly runtime: AppRuntime = createAppRuntime()
  ) {}

  public open(options: ExistingEntityPickerOpenOptions<TItem>): void {
    this.close();
    this.activeOptions = options;
    const previousActiveElement =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const overlayHost = this.resolveOverlayHost();
    const scopedToCanvas = overlayHost !== document.body;
    const positionClass = scopedToCanvas ? 'absolute' : 'fixed';
    const presentation = this.overlayController.resolvePresentation();
    this.mobilePresentation = presentation !== 'dialog';
    this.overlayController.open({
      presentation,
      registerInService: this.mobilePresentation,
      blocking: true,
      dismissOnBackdrop: true,
      dismissOnEscape: true,
      restoreFocusTo: previousActiveElement,
    });

    const backdrop = document.createElement('div');
    backdrop.className = `${positionClass} inset-0 bg-neutral-solid/10`;
    backdrop.style.zIndex = '55';
    backdrop.style.pointerEvents = this.mobilePresentation ? 'auto' : 'none';

    const container = createSurface({
      elevated: true,
      className: this.mobilePresentation
        ? `${positionClass} inset-x-0 bottom-0 top-auto h-[min(86dvh,44rem)] w-full rounded-none rounded-t-[1.75rem] p-4 pb-[max(1rem,env(safe-area-inset-bottom))] text-sm text-secondary-foreground`
        : `${positionClass} right-0 top-0 h-full w-[540px] max-w-[96vw] rounded-none rounded-l-[1.75rem] p-4 text-sm text-secondary-foreground`,
    });
    container.style.display = 'flex';
    container.style.flexDirection = 'column';
    container.style.gap = '0';
    container.style.zIndex = '60';
    container.style.pointerEvents = 'auto';
    container.style.transition = 'width 140ms ease, padding 140ms ease';
    container.setAttribute('aria-label', this.getDialogTitle());
    if (this.mobilePresentation) {
      container.setAttribute('role', 'dialog');
      container.setAttribute('aria-modal', 'true');
    } else {
      container.setAttribute('role', 'complementary');
      container.removeAttribute('aria-modal');
    }
    container.tabIndex = 0;

    const header = document.createElement('div');
    header.className = 'mb-4 flex items-start justify-between gap-3';
    const titleWrap = document.createElement('div');
    titleWrap.className = 'min-w-0 flex-1';
    const title = document.createElement('div');
    title.className =
      'truncate text-[20px] font-semibold leading-7 text-foreground';
    title.textContent = this.getDrawerTitle();
    const subtitle = document.createElement('div');
    subtitle.className = 'mt-1.5 text-[12px] leading-5 text-muted-foreground';
    subtitle.textContent = this.getDrawerSubtitle();
    titleWrap.append(title, subtitle);

    const closeBtn = createIconButton({
      icon: 'x-mark',
      size: 'sm',
      tone: 'text',
      title: this.runtime.i18n.t('existingPicker.close'),
      ariaLabel: this.runtime.i18n.t('existingPicker.closePicker'),
    });
    closeBtn.addEventListener('click', () => this.close());
    header.append(titleWrap, closeBtn);

    const controlsHost = document.createElement('div');
    controlsHost.className = 'mb-2 flex flex-col gap-2';

    const usesInternalSearch = this.config.searchMode !== 'external';
    const searchControl = usesInternalSearch
      ? createInput({
          type: 'search',
          placeholder: this.getSearchPlaceholder(),
          leadingIcon: 'magnifying-glass',
          inputClassName:
            'h-11 rounded-xl border-border bg-surface-hover/80 pr-4 text-[14px] shadow-none placeholder:text-muted-foreground focus:border-strong-border focus:bg-card',
          leadingIconClassName: 'text-muted-foreground',
        })
      : null;
    const searchField = searchControl?.element ?? null;
    const searchInput = searchControl?.input ?? null;
    if (searchField) {
      controlsHost.appendChild(searchField);
    }

    const list = document.createElement('div');
    list.className = 'min-h-0 flex-1 overflow-auto pr-1';

    const footerDivider = createDivider({ inset: false, tone: 'soft' });
    const footer = document.createElement('div');
    footer.className = 'pt-3';

    const compactPanel = document.createElement('div');
    compactPanel.className =
      'hidden h-full flex-col items-center justify-center gap-3 rounded-[1.25rem] bg-surface-hover px-3 py-4 text-center';
    compactPanel.style.display = 'none';
    const compactTitle = document.createElement('div');
    compactTitle.className =
      'text-[11px] font-medium tracking-[0.01em] text-secondary-foreground';
    compactTitle.textContent = this.runtime.i18n.t(
      'existingPicker.compactTitle'
    );
    const compactHint = document.createElement('div');
    compactHint.className =
      'max-w-[12rem] text-[11px] leading-4 text-muted-foreground';
    compactHint.textContent = this.getCompactHint();
    const expandBtn = createTextButton({
      text: this.runtime.i18n.t('existingPicker.backToList'),
      tone: 'soft',
      className: 'px-3 py-1.5 text-[11px] font-medium',
    });
    expandBtn.addEventListener('click', () => this.setViewMode('full'));
    const compactCloseBtn = createTextButton({
      text: this.runtime.i18n.t('existingPicker.close'),
      tone: 'text',
      className: 'px-3 py-1 text-[11px] font-medium',
      ariaLabel: this.runtime.i18n.t('existingPicker.closePicker'),
    });
    compactCloseBtn.addEventListener('click', () => this.close());
    const compactActions = document.createElement('div');
    compactActions.className = 'flex flex-col items-center gap-2';
    compactActions.append(expandBtn, compactCloseBtn);
    compactPanel.append(compactTitle, compactHint, compactActions);

    const containerParts: HTMLElement[] = [];
    if (this.mobilePresentation) {
      const grabber = document.createElement('div');
      grabber.className =
        'mx-auto mb-2 h-1.5 w-10 shrink-0 rounded-full bg-surface-active/90';
      grabber.setAttribute('aria-hidden', 'true');
      containerParts.push(grabber);
    }
    containerParts.push(header, controlsHost, list, footer, compactPanel);
    container.append(...containerParts);
    overlayHost.appendChild(backdrop);
    overlayHost.appendChild(container);
    if (this.mobilePresentation) {
      this.backdropCloseHandler = (event: MouseEvent) => {
        if (event.target !== backdrop) return;
        this.close();
      };
      backdrop.addEventListener('click', this.backdropCloseHandler);
    }

    this.backdrop = backdrop;
    this.container = container;
    this.header = header;
    this.titleEl = title;
    this.subtitleEl = subtitle;
    this.closeBtn = closeBtn;
    this.searchField = searchField;
    this.searchInput = searchInput;
    this.controlsHost = controlsHost;
    this.list = list;
    this.footerDivider = footerDivider;
    this.footer = footer;
    this.compactPanel = compactPanel;
    this.compactTitleEl = compactTitle;
    this.compactHintEl = compactHint;
    this.compactExpandBtn = expandBtn;
    this.compactCloseBtn = compactCloseBtn;
    this.controlsCleanup =
      this.config.onOpenControls?.({
        runtime: this.runtime,
        controlsHost,
        list,
        reload: (options?: { term?: string }) => {
          const nextTerm =
            options?.term !== undefined
              ? options.term.trim()
              : (searchInput?.value ?? this.currentTerm).trim();
          if (searchInput) {
            searchInput.value = nextTerm;
            this.clearSearchDebounce();
          }
          this.resetAndLoad(nextTerm);
        },
      }) ?? null;
    this.listScrollHandler = () => this.maybeAutoLoadMore();
    this.list.addEventListener('scroll', this.listScrollHandler);
    this.pendingDropCompleted = false;
    this.setViewMode('full');
    this.disposeRuntimeSubscription = this.runtime.subscribe(
      () => {
        this.refreshTranslations();
      },
      { emitCurrent: true }
    );
    this.canvasChangesSubscription =
      options.canvasChanges?.subscribe(() => {
        this.refreshRenderedItems();
      }) ?? null;

    if (searchInput) {
      searchInput.addEventListener('input', () => {
        this.clearSearchDebounce();
        this.searchDebounce = window.setTimeout(() => {
          this.searchDebounce = null;
          this.resetAndLoad(searchInput.value.trim());
        }, 250);
      });
    }

    this.resetAndLoad('');
    searchInput?.focus();
    container.addEventListener('keydown', (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      this.close();
    });

    this.dropCompletedHandler = (event: Event) => {
      const customEvent =
        event as CustomEvent<ExistingPickerDropCompletedDetail>;
      if (customEvent.detail?.kind !== this.config.dragKind) return;
      this.pendingDropCompleted = true;
      this.refreshRenderedItems();
      if (!this.pickerDragActive) {
        this.pendingDropCompleted = false;
        this.setViewMode('full');
      }
    };
    window.addEventListener(
      EXISTING_PICKER_EVENT_NAMES.dropCompleted,
      this.dropCompletedHandler
    );
  }

  public close(): void {
    this.clearSearchDebounce();
    this.loadSubscription?.unsubscribe();
    this.loadSubscription = null;
    this.canvasChangesSubscription?.unsubscribe();
    this.canvasChangesSubscription = null;
    this.disposeRuntimeSubscription?.();
    this.disposeRuntimeSubscription = null;
    this.controlsCleanup?.();
    this.controlsCleanup = null;
    if (this.dropCompletedHandler) {
      window.removeEventListener(
        EXISTING_PICKER_EVENT_NAMES.dropCompleted,
        this.dropCompletedHandler
      );
      this.dropCompletedHandler = null;
    }
    if (this.backdrop && this.backdropCloseHandler) {
      this.backdrop.removeEventListener('click', this.backdropCloseHandler);
      this.backdropCloseHandler = null;
    }
    this.overlayController.close();
    if (this.activePointerDrag) {
      this.cancelActivePointerDrag();
    }
    this.pendingDropCompleted = false;
    this.setViewMode('full');
    if (this.container) {
      this.container.remove();
      this.container = null;
    }
    if (this.backdrop) {
      this.backdrop.remove();
      this.backdrop = null;
    }
    if (this.list && this.listScrollHandler) {
      this.list.removeEventListener('scroll', this.listScrollHandler);
    }
    this.header = null;
    this.titleEl = null;
    this.subtitleEl = null;
    this.closeBtn = null;
    this.searchField = null;
    this.searchInput = null;
    this.controlsHost = null;
    this.list = null;
    this.footerDivider = null;
    this.footer = null;
    this.compactPanel = null;
    this.compactTitleEl = null;
    this.compactHintEl = null;
    this.compactExpandBtn = null;
    this.compactCloseBtn = null;
    this.listScrollHandler = null;
    this.activeOptions = null;
    this.items = [];
    this.currentPage = 0;
    this.hasMore = false;
    this.currentTerm = '';
    this.isLoading = false;
    this.loadMoreError = false;
    this.suppressPickUntilTs = 0;
    this.mobilePresentation = false;
  }

  private clearSearchDebounce(): void {
    if (this.searchDebounce === null) return;
    window.clearTimeout(this.searchDebounce);
    this.searchDebounce = null;
  }

  private resetAndLoad(term: string): void {
    this.currentTerm = term;
    this.currentPage = 0;
    this.hasMore = false;
    this.items = [];
    this.loadMoreError = false;
    this.renderMessage(this.runtime.i18n.t('existingPicker.loading'));
    this.renderFooter();
    this.fetchPage(1, false);
  }

  private fetchPage(page: number, append: boolean): void {
    if (!this.activeOptions) return;
    const token = ++this.requestToken;
    this.isLoading = true;
    this.loadMoreError = false;
    if (!append) {
      this.renderMessage(this.runtime.i18n.t('existingPicker.loading'));
    }
    this.renderFooter();
    this.loadSubscription?.unsubscribe();
    this.loadSubscription = this.loadItemsPage(
      this.currentTerm,
      page,
      this.pageSize
    ).subscribe({
      next: (result) => {
        if (token !== this.requestToken || !this.container) return;
        this.isLoading = false;
        this.currentPage = page;
        this.hasMore = result.hasMore;
        this.items = append ? [...this.items, ...result.items] : result.items;
        this.renderItems();
        this.renderFooter();
        this.maybeAutoLoadMore();
      },
      error: () => {
        if (token !== this.requestToken || !this.container) return;
        this.isLoading = false;
        this.loadMoreError = true;
        if (!append) {
          this.renderLoadErrorState();
        }
        this.renderFooter();
      },
    });
  }

  private loadMore(): void {
    if (this.isLoading || !this.hasMore) return;
    this.fetchPage(this.currentPage + 1, true);
  }

  private renderItems(): void {
    const list = this.list;
    if (!list || !this.activeOptions) return;
    list.innerHTML = '';
    if (this.items.length === 0) {
      this.renderEmptyState();
      return;
    }
    this.items.forEach((item) => {
      const onCanvas = this.activeOptions?.isOnCanvas(item) ?? false;
      const row = document.createElement('div');
      row.className =
        'group mb-2 cursor-pointer rounded-2xl border border-transparent bg-surface-hover/78 px-4 py-3 transition-all duration-150 hover:border-border hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';
      if (onCanvas) {
        row.classList.remove(
          'border-transparent',
          'bg-surface-hover/78',
          'hover:border-border',
          'hover:bg-card'
        );
        row.classList.add(
          'border-border',
          'bg-surface-muted/95',
          'shadow-[inset_0_1px_0_rgba(255,255,255,0.65)]',
          'hover:border-strong-border',
          'hover:bg-surface-muted'
        );
      }
      row.setAttribute('role', 'button');
      row.tabIndex = 0;

      const handlePick = (force: boolean = false): void => {
        if (!force && this.shouldSuppressPick()) return;
        this.activeOptions?.onPick(
          item,
          this.activeOptions.sceneX,
          this.activeOptions.sceneY
        );
        this.refreshRenderedItems();
      };

      row.addEventListener('click', () => {
        handlePick();
      });
      row.addEventListener('keydown', (event: KeyboardEvent) => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        handlePick(true);
      });
      row.addEventListener('pointerdown', (event: PointerEvent) => {
        this.beginPointerDrag(item, event);
      });

      const topRow = document.createElement('div');
      topRow.className = 'flex items-start justify-between gap-3';

      const textWrap = document.createElement('div');
      textWrap.className = 'min-w-0 flex-1';
      const title = document.createElement('div');
      title.className =
        'truncate text-[15px] font-semibold leading-5 text-foreground';
      title.textContent =
        this.config.getTitle(item) || this.getUntitledItemLabel();
      textWrap.appendChild(title);

      const actionBtn = createTextButton({
        text: onCanvas
          ? (this.config.findLabel ??
            this.runtime.i18n.t('existingPicker.find'))
          : (this.config.addLabel ?? this.runtime.i18n.t('existingPicker.add')),
        tone: onCanvas ? 'text' : 'soft',
        className:
          'h-8 shrink-0 rounded-full px-3 py-1 text-[11px] font-medium',
      });
      actionBtn.addEventListener('click', (event: MouseEvent) => {
        event.stopPropagation();
        handlePick(true);
      });

      topRow.append(textWrap, actionBtn);

      const meta = document.createElement('div');
      meta.className =
        'mt-2 flex flex-wrap items-center gap-2 overflow-hidden text-[11px] text-muted-foreground';

      const statusValue = this.config.getStatus?.(item);
      if (statusValue !== undefined && statusValue !== null) {
        const statusChip = this.createChip(
          this.config.formatStatusLabel?.(statusValue, this.runtime) ??
            this.formatEnum(statusValue),
          this.config.getStatusChipPalette?.(statusValue) ??
            this.getStatusChipPalette(statusValue)
        );
        meta.append(statusChip);
      }
      const priorityValue = this.config.getPriority?.(item);
      if (priorityValue !== undefined && priorityValue !== null) {
        const priorityChip = this.createPriorityChip(priorityValue);
        meta.append(priorityChip);
      }
      const updatedAtValue = this.config.getUpdatedAt?.(item);
      const updatedAt = this.getUpdatedAtLabel(updatedAtValue);
      if (updatedAt) {
        const updated = document.createElement('span');
        updated.className = 'truncate text-[11px] text-muted-foreground';
        updated.textContent = this.runtime.i18n.t('existingPicker.updated', {
          date: updatedAt,
        });
        meta.appendChild(updated);
      }

      row.append(topRow);
      if (meta.childNodes.length > 0) {
        row.append(meta);
      }

      list.appendChild(row);
    });
  }

  private renderFooter(): void {
    if (!this.footer || !this.activeOptions) return;
    this.footer.innerHTML = '';
    if (this.footerDivider) {
      this.footerDivider.style.display = 'none';
    }
    if (this.viewMode === 'mini') {
      return;
    }
    if (this.items.length === 0 && !this.hasMore && !this.loadMoreError) {
      return;
    }

    if (this.hasMore || this.loadMoreError) {
      if (!this.loadMoreError) {
        const hint = document.createElement('div');
        hint.className =
          'flex items-center justify-between gap-3 px-1 text-[11px] text-muted-foreground';
        const label = document.createElement('span');
        label.textContent = this.isLoading
          ? this.runtime.i18n.t('existingPicker.loadingMore')
          : this.runtime.i18n.t('existingPicker.scrollForMore');
        const meta = document.createElement('span');
        meta.textContent = this.runtime.i18n.t('existingPicker.shownCount', {
          count: this.items.length,
        });
        hint.append(label, meta);
        this.footer.appendChild(hint);
        if (this.footerDivider) {
          this.footerDivider.style.display = '';
        }
        return;
      }
      const retryBtn = createTextButton({
        text: this.loadMoreError
          ? this.runtime.i18n.t('existingPicker.retryLoadMore')
          : this.runtime.i18n.t('existingPicker.loadMore'),
        tone: 'soft',
        disabled: this.isLoading,
        className: 'w-full justify-center px-2 py-1 text-xs',
        onClick: () => this.loadMore(),
      });
      this.footer.appendChild(retryBtn);
      if (this.footerDivider) {
        this.footerDivider.style.display = '';
      }
      return;
    }

    const summary = document.createElement('div');
    summary.className =
      'flex items-center justify-between gap-3 px-1 text-[11px] text-muted-foreground';
    const loaded = document.createElement('span');
    loaded.textContent = this.runtime.i18n.t('existingPicker.resultsCount', {
      count: this.items.length,
    });
    const onCanvasCount = this.items.filter((item) =>
      this.activeOptions?.isOnCanvas(item)
    ).length;
    const state = document.createElement('span');
    state.textContent =
      onCanvasCount > 0
        ? this.runtime.i18n.t('existingPicker.onCanvasCount', {
            count: onCanvasCount,
          })
        : this.runtime.i18n.t('existingPicker.readyToPlace');
    summary.append(loaded, state);
    this.footer.appendChild(summary);
    if (this.footerDivider) {
      this.footerDivider.style.display = '';
    }
  }

  private maybeAutoLoadMore(): void {
    if (!this.list || this.isLoading || !this.hasMore || this.loadMoreError) {
      return;
    }
    const remaining =
      this.list.scrollHeight - this.list.scrollTop - this.list.clientHeight;
    if (remaining <= 48) {
      this.loadMore();
    }
  }

  private renderMessage(message: string): void {
    if (!this.list) return;
    this.list.innerHTML = '';
    const row = document.createElement('div');
    row.className =
      'rounded-[1.25rem] bg-surface-hover px-5 py-8 text-center text-sm text-muted-foreground';
    row.textContent = message;
    this.list.appendChild(row);
  }

  private renderStateCard(card: ExistingEntityPickerStateCard): void {
    if (!this.list) return;
    this.list.innerHTML = '';
    const wrapper = document.createElement('div');
    wrapper.className =
      'rounded-[1.25rem] bg-surface-hover px-5 py-8 text-center text-sm text-muted-foreground';

    const title = document.createElement('div');
    title.className = 'text-[14px] font-medium text-secondary-foreground';
    title.textContent = card.title;

    const subtitle = document.createElement('div');
    subtitle.className = 'mt-2 text-[12px] leading-5 text-muted-foreground';
    subtitle.textContent = card.subtitle;

    wrapper.append(title, subtitle);
    this.list.appendChild(wrapper);
  }

  private renderLoadErrorState(): void {
    const customState = this.config.getLoadErrorState?.({
      term: this.currentTerm,
      items: [...this.items],
    });
    if (customState) {
      this.renderStateCard(customState);
      return;
    }
    this.renderMessage(this.runtime.i18n.t('existingPicker.failedToLoadItems'));
  }

  private renderEmptyState(): void {
    const customState = this.config.getEmptyState?.({
      term: this.currentTerm,
      items: [...this.items],
    });
    if (customState) {
      this.renderStateCard(customState);
      return;
    }
    this.renderStateCard({
      title: this.currentTerm
        ? this.getEmptyStateTitle('withTerm')
        : this.getEmptyStateTitle('withoutTerm'),
      subtitle: this.currentTerm
        ? this.getEmptyStateSubtitle('withTerm')
        : this.getEmptyStateSubtitle('withoutTerm'),
    });
  }

  private refreshRenderedItems(): void {
    if (!this.container || !this.activeOptions) return;
    this.renderItems();
    this.renderFooter();
  }

  private beginPointerDrag(item: TItem, event: PointerEvent): void {
    if (event.button !== 0 || event.pointerType === 'touch') return;
    if (this.activePointerDrag) return;

    const fallbackTitle =
      this.config.getTitle(item) || this.getSingularItemLabel(true);
    const dragState = {
      item,
      title: fallbackTitle,
      pointerId: event.pointerId,
      started: false,
      lastClientX: event.clientX,
      lastClientY: event.clientY,
      cleanup: (): void => {},
    };

    const cleanup = (): void => {
      window.removeEventListener('pointermove', handlePointerMove, true);
      window.removeEventListener('pointerup', handlePointerUp, true);
      window.removeEventListener('pointercancel', handlePointerCancel, true);
      document.body.style.userSelect = '';
    };

    const handlePointerMove = (moveEvent: PointerEvent): void => {
      if (this.activePointerDrag !== dragState) return;
      if (moveEvent.pointerId !== dragState.pointerId) return;
      dragState.lastClientX = moveEvent.clientX;
      dragState.lastClientY = moveEvent.clientY;

      if (!dragState.started) {
        const dx = moveEvent.clientX - event.clientX;
        const dy = moveEvent.clientY - event.clientY;
        if (Math.hypot(dx, dy) < this.dragStartThresholdPx) {
          return;
        }
        dragState.started = true;
        this.startPickerDrag(
          dragState.item,
          dragState.title,
          moveEvent.clientX,
          moveEvent.clientY
        );
      }

      moveEvent.preventDefault();
      this.emitDragMove(moveEvent.clientX, moveEvent.clientY);
    };

    const finishPointerDrag = (
      endEvent: PointerEvent,
      cancelled: boolean
    ): void => {
      if (this.activePointerDrag !== dragState) return;
      if (endEvent.pointerId !== dragState.pointerId) return;
      dragState.lastClientX = endEvent.clientX;
      dragState.lastClientY = endEvent.clientY;
      this.activePointerDrag = null;
      cleanup();
      if (!dragState.started) return;
      endEvent.preventDefault();
      this.finishPickerDrag(
        dragState.item,
        dragState.title,
        dragState.lastClientX,
        dragState.lastClientY,
        cancelled
      );
    };

    const handlePointerUp = (upEvent: PointerEvent): void => {
      finishPointerDrag(upEvent, false);
    };

    const handlePointerCancel = (cancelEvent: PointerEvent): void => {
      finishPointerDrag(cancelEvent, true);
    };

    dragState.cleanup = cleanup;
    this.activePointerDrag = dragState;
    document.body.style.userSelect = 'none';
    window.addEventListener('pointermove', handlePointerMove, true);
    window.addEventListener('pointerup', handlePointerUp, true);
    window.addEventListener('pointercancel', handlePointerCancel, true);
  }

  private startPickerDrag(
    item: TItem,
    title: string,
    clientX: number,
    clientY: number
  ): void {
    this.pickerDragActive = true;
    this.pendingDropCompleted = false;
    this.suppressPickUntilTs = performance.now() + this.pickSuppressionMs;
    requestAnimationFrame(() => {
      if (this.pickerDragActive) {
        this.setViewMode('mini');
      }
    });
    emitExistingPickerDragStarted(
      this.config.dragKind,
      item,
      title,
      clientX,
      clientY
    );
  }

  private finishPickerDrag(
    item: TItem,
    title: string,
    clientX: number,
    clientY: number,
    cancelled: boolean
  ): void {
    if (!this.pickerDragActive) return;
    this.pickerDragActive = false;
    this.suppressPickUntilTs = performance.now() + this.pickSuppressionMs;
    emitExistingPickerDragEnded(
      this.config.dragKind,
      item,
      title,
      clientX,
      clientY,
      cancelled
    );
    if (this.pendingDropCompleted) {
      this.pendingDropCompleted = false;
      this.setViewMode('full');
    } else {
      this.setViewMode('mini');
    }
  }

  private cancelActivePointerDrag(): void {
    const dragState = this.activePointerDrag;
    if (!dragState) return;
    this.activePointerDrag = null;
    dragState.cleanup();
    if (!dragState.started) return;
    this.finishPickerDrag(
      dragState.item,
      dragState.title,
      dragState.lastClientX,
      dragState.lastClientY,
      true
    );
  }

  private createChip(label: string, palette: string): HTMLSpanElement {
    const chip = document.createElement('span');
    chip.className =
      `inline-flex shrink-0 items-center rounded-full border px-2.5 py-1 text-[10px] font-medium ${palette}`.trim();
    chip.textContent = label;
    return chip;
  }

  private createPriorityChip(priority: unknown): HTMLSpanElement {
    const chip = document.createElement('span');
    chip.className =
      `inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-medium ${this.getPriorityChipPalette(priority)}`.trim();

    const iconSpec = this.getPriorityIconSpec(priority);
    if (iconSpec) {
      const icon = createIcon(iconSpec.icon, { size: 12, strokeWidth: 2 });
      icon.classList.add('shrink-0', iconSpec.iconColorClassName);
      chip.appendChild(icon);
    }

    const label = document.createElement('span');
    label.textContent = this.formatEnum(priority);
    chip.appendChild(label);
    return chip;
  }

  private getStatusChipPalette(status: unknown): string {
    const normalized = this.normalizeChipValue(status);
    if (
      normalized.includes('completed') ||
      normalized.includes('done') ||
      normalized.includes('archived')
    ) {
      return 'border-success-border/80 bg-success-subtle text-success-emphasis';
    }
    if (
      normalized.includes('active') ||
      normalized.includes('in progress') ||
      normalized.includes('progress')
    ) {
      return 'border-info-border/80 bg-info-subtle text-info-emphasis';
    }
    if (normalized.includes('pending') || normalized.includes('described')) {
      return 'border-warning-border/80 bg-warning-subtle text-warning-emphasis';
    }
    if (normalized.includes('cancelled') || normalized.includes('canceled')) {
      return 'border-border bg-surface-muted text-secondary-foreground';
    }
    return 'border-border/80 bg-card text-secondary-foreground';
  }

  private getPriorityChipPalette(priority: unknown): string {
    const normalized = this.normalizeChipValue(priority);
    if (normalized === 'highest') {
      return 'border-destructive-border/80 bg-destructive-subtle text-destructive-emphasis';
    }
    if (normalized === 'high') {
      return 'border-destructive-border/80 bg-destructive-subtle text-destructive-emphasis';
    }
    if (normalized === 'medium') {
      return 'border-orange-200/80 bg-orange-50 text-orange-700';
    }
    if (normalized === 'low') {
      return 'border-success-border/80 bg-success-subtle text-success-emphasis';
    }
    if (normalized === 'lowest') {
      return 'border-success-border/80 bg-success-subtle text-success-emphasis';
    }
    return 'border-border/80 bg-card text-secondary-foreground';
  }

  private getPriorityIconSpec(
    priority: unknown
  ): { icon: IconName; iconColorClassName: string } | null {
    const normalized = this.normalizeChipValue(priority);
    if (normalized === 'highest') {
      return {
        icon: 'chevron-double-up',
        iconColorClassName: 'text-destructive-emphasis',
      };
    }
    if (normalized === 'high') {
      return {
        icon: 'chevron-up',
        iconColorClassName: 'text-destructive-emphasis',
      };
    }
    if (normalized === 'medium') {
      return {
        icon: 'bars-2',
        iconColorClassName: 'text-orange-500',
      };
    }
    if (normalized === 'low') {
      return {
        icon: 'chevron-down',
        iconColorClassName: 'text-info-emphasis',
      };
    }
    if (normalized === 'lowest') {
      return {
        icon: 'chevron-double-down',
        iconColorClassName: 'text-info-emphasis',
      };
    }
    return null;
  }

  private normalizeChipValue(value: unknown): string {
    return typeof value === 'string'
      ? value.trim().toLowerCase().replace(/[_-]+/g, ' ')
      : '';
  }

  private formatEnum(value: unknown): string {
    if (typeof value !== 'string' || value.trim().length === 0) {
      return this.runtime.i18n.t('existingPicker.unknown');
    }
    const normalized = this.normalizeChipValue(value);
    if (normalized === 'defined' || normalized === 'draft') {
      return this.runtime.i18n.t('status.defined');
    }
    if (normalized === 'pending' || normalized === 'described') {
      return this.runtime.i18n.t('status.pending');
    }
    if (
      normalized === 'in progress' ||
      normalized === 'progress' ||
      normalized === 'active'
    ) {
      return this.runtime.i18n.t('status.inProgress');
    }
    if (
      normalized === 'done' ||
      normalized === 'completed' ||
      normalized === 'archived'
    ) {
      return this.runtime.i18n.t('status.done');
    }
    if (normalized === 'highest') {
      return this.runtime.i18n.t('priority.highest');
    }
    if (normalized === 'high') {
      return this.runtime.i18n.t('priority.high');
    }
    if (normalized === 'medium') {
      return this.runtime.i18n.t('priority.medium');
    }
    if (normalized === 'low') {
      return this.runtime.i18n.t('priority.low');
    }
    if (normalized === 'lowest') {
      return this.runtime.i18n.t('priority.lowest');
    }
    return value
      .replace(/_/g, ' ')
      .split(' ')
      .filter((part) => part.length > 0)
      .map((part) => part[0].toUpperCase() + part.slice(1))
      .join(' ');
  }

  private getUpdatedAtLabel(raw: unknown): string | null {
    if (raw === undefined || raw === null) return null;
    const date =
      raw instanceof Date
        ? raw
        : new Date(
            typeof raw === 'string' || typeof raw === 'number' ? raw : ''
          );
    if (Number.isNaN(date.getTime())) return null;
    return this.runtime.i18n.formatDate(date, {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
    });
  }

  private emitDragMove(clientX: number, clientY: number): void {
    emitExistingPickerDragMoved(this.config.dragKind, clientX, clientY);
  }

  private getDrawerSubtitle(): string {
    return this.runtime.i18n.t(
      `existingPicker.drawerSubtitle.${this.getItemKind()}`
    );
  }

  private getDrawerTitle(): string {
    return this.getPluralItemLabel(true);
  }

  private getDialogTitle(): string {
    return this.runtime.i18n.t(
      `existingPicker.dialogTitle.${this.getItemKind()}`
    );
  }

  private shouldSuppressPick(): boolean {
    return (
      this.pickerDragActive || performance.now() < this.suppressPickUntilTs
    );
  }

  private resolveOverlayHost(): HTMLElement {
    if (typeof document === 'undefined') {
      throw new Error('ExistingEntityPicker requires a browser document');
    }
    const canvasUiRoot = document.getElementById('canvas-ui-root');
    return canvasUiRoot instanceof HTMLElement ? canvasUiRoot : document.body;
  }

  private refreshTranslations(): void {
    if (!this.container) return;
    this.container.setAttribute('aria-label', this.getDialogTitle());
    if (this.titleEl) {
      this.titleEl.textContent = this.getDrawerTitle();
    }
    if (this.subtitleEl) {
      this.subtitleEl.textContent = this.getDrawerSubtitle();
    }
    if (this.closeBtn) {
      const closeLabel = this.runtime.i18n.t('existingPicker.close');
      const closePickerLabel = this.runtime.i18n.t(
        'existingPicker.closePicker'
      );
      this.closeBtn.title = closeLabel;
      this.closeBtn.setAttribute('aria-label', closePickerLabel);
    }
    if (this.searchInput) {
      this.searchInput.placeholder = this.getSearchPlaceholder();
    }
    if (this.compactTitleEl) {
      this.compactTitleEl.textContent = this.runtime.i18n.t(
        'existingPicker.compactTitle'
      );
    }
    if (this.compactHintEl) {
      this.compactHintEl.textContent = this.getCompactHint();
    }
    if (this.compactExpandBtn) {
      this.compactExpandBtn.textContent = this.runtime.i18n.t(
        'existingPicker.backToList'
      );
    }
    if (this.compactCloseBtn) {
      const closeLabel = this.runtime.i18n.t('existingPicker.close');
      this.compactCloseBtn.textContent = closeLabel;
      this.compactCloseBtn.setAttribute(
        'aria-label',
        this.runtime.i18n.t('existingPicker.closePicker')
      );
    }
    this.refreshContent();
  }

  private refreshContent(): void {
    if (!this.list) return;
    if (this.isLoading && this.items.length === 0) {
      this.renderMessage(this.runtime.i18n.t('existingPicker.loading'));
      this.renderFooter();
      return;
    }
    if (this.items.length === 0) {
      if (this.loadMoreError) {
        this.renderLoadErrorState();
      } else {
        this.renderEmptyState();
      }
      this.renderFooter();
      return;
    }
    this.renderItems();
    this.renderFooter();
  }

  private getItemKind(): 'goal' | 'story' | 'task' | 'habit' {
    if (this.config.dragKind === 'existing-goal') {
      return 'goal';
    }
    if (this.config.dragKind === 'existing-story') {
      return 'story';
    }
    if (this.config.dragKind === 'existing-habit') {
      return 'habit';
    }
    return 'task';
  }

  private getSearchPlaceholder(): string {
    return this.runtime.i18n.t(
      `existingPicker.searchPlaceholder.${this.getItemKind()}`
    );
  }

  private getCompactHint(): string {
    return this.runtime.i18n.t(
      `existingPicker.compactHint.${this.getItemKind()}`
    );
  }

  private getUntitledItemLabel(): string {
    return this.runtime.i18n.t(`existingPicker.untitled.${this.getItemKind()}`);
  }

  private getEmptyStateTitle(mode: 'withTerm' | 'withoutTerm'): string {
    return this.runtime.i18n.t(
      mode === 'withTerm'
        ? `existingPicker.empty.notFound.${this.getItemKind()}`
        : `existingPicker.empty.none.${this.getItemKind()}`
    );
  }

  private getEmptyStateSubtitle(mode: 'withTerm' | 'withoutTerm'): string {
    return this.runtime.i18n.t(
      mode === 'withTerm'
        ? `existingPicker.emptySubtitle.withTerm.${this.getItemKind()}`
        : `existingPicker.emptySubtitle.noTerm.${this.getItemKind()}`
    );
  }

  private getSingularItemLabel(capitalize = false): string {
    return this.formatItemLabel(
      this.runtime.i18n.t(`canvasContextMenu.${this.getItemKind()}`),
      capitalize
    );
  }

  private getPluralItemLabel(capitalize = false): string {
    const pluralKey =
      this.getItemKind() === 'goal'
        ? 'canvasContextMenu.goals'
        : this.getItemKind() === 'story'
          ? 'canvasContextMenu.stories'
          : this.getItemKind() === 'habit'
            ? 'canvasContextMenu.habits'
            : 'canvasContextMenu.tasks';
    return this.formatItemLabel(this.runtime.i18n.t(pluralKey), capitalize);
  }

  private formatItemLabel(label: string, capitalize = false): string {
    if (!capitalize || label.length === 0) {
      return label;
    }
    return label.charAt(0).toUpperCase() + label.slice(1);
  }

  private setViewMode(mode: 'full' | 'mini'): void {
    if (this.mobilePresentation && mode === 'mini') {
      mode = 'full';
    }
    this.viewMode = mode;
    if (
      !this.container ||
      !this.header ||
      !this.searchField ||
      !this.searchInput ||
      !this.list ||
      !this.footer ||
      !this.compactPanel
    ) {
      return;
    }

    if (mode === 'mini') {
      this.container.style.width = '132px';
      this.container.style.padding = '12px 8px';
      this.header.style.display = 'none';
      this.searchField.style.display = 'none';
      if (this.footerDivider) {
        this.footerDivider.style.display = 'none';
      }
      this.list.style.display = 'none';
      this.footer.style.display = 'none';
      this.compactPanel.style.display = 'flex';
      if (this.backdrop) {
        this.backdrop.style.background = 'rgba(15, 23, 42, 0.06)';
      }
      return;
    }

    this.container.style.width = '';
    this.container.style.padding = '16px 14px 12px 14px';
    this.header.style.display = '';
    this.searchField.style.display = '';
    if (this.footerDivider) {
      this.footerDivider.style.display = '';
    }
    this.list.style.display = '';
    this.footer.style.display = '';
    this.compactPanel.style.display = 'none';
    if (this.backdrop) {
      this.backdrop.style.background = '';
    }
  }
}
