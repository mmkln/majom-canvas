import { createIcon, type IconName } from '../canvas/ui/icons.ts';
import { HabitsQuickModal } from './components/HabitsQuickModal.ts';
import type { HabitsQuickStatusSnapshot } from './components/HabitsQuickModal.ts';
import { NotesQuickModal } from './components/NotesQuickModal.ts';
import type { WorkspaceView } from './WorkspaceView.ts';
import type { TimeClusteringLayoutMode } from '../time-clustering/domain/types.ts';
import { emitAiAssistantToggleRequested } from '../ai-assistant/aiAssistantEvents.ts';
import {
  emitTimeClusteringToggleRequested,
  emitWorkspaceViewChangeRequested,
} from './workspaceEvents.ts';
import {
  createSidebarDivider,
  createSidebarRailButton,
  setSidebarRailButtonActive,
  setSidebarRailButtonBadge,
  SIDEBAR_TOKENS,
} from '../../ui-lib/src/hud/index.ts';
import { AppRuntime, createAppRuntime } from '../../app-runtime/index.ts';
import type { I18nService } from '../../i18n/index.ts';
import { EnergySelectorControl } from './components/EnergySelectorControl.ts';

const CONTROL_TRANSITION = 'background-color 120ms ease, color 120ms ease';

type WorkspaceControlsBarVariant = 'floating' | 'header' | 'sidebar';

type ViewOption = {
  view: WorkspaceView;
  icon: IconName;
};

type WorkspaceControlsBarOptions = {
  runtime?: AppRuntime;
  initialView: WorkspaceView;
  initialChatOpen?: boolean;
  initialTimeClusteringOpen?: boolean;
  initialTimeClusteringLayoutMode?: TimeClusteringLayoutMode;
  showBoards?: boolean;
  showKanban?: boolean;
  showFlows?: boolean;
  showFocusBoard?: boolean;
  showLearningStudio?: boolean;
  showTimeClustering?: boolean;
  showRoutines?: boolean;
  showNotes?: boolean;
  showChat?: boolean;
  showEnergy?: boolean;
  trailingAccessory?: HTMLElement | null;
  variant?: WorkspaceControlsBarVariant;
};

type VariantMetrics = {
  rootGap: string;
  groupGap: string;
  iconButtonSizePx: number;
  iconSizePx: number;
  iconStrokeWidth: number;
  iconButtonRadiusPx: number;
  routinesHeightPx: number;
  routinesPadding: string;
  routinesRadiusPx: number;
  routinesIconSizePx: number;
  routinesIconStrokeWidth: number;
  routinesLabelFontSizePx: number;
  dividerHeightPx: number;
  dividerMargin: string;
  dividerColor: string;
  inactiveIconColor: string;
  inactiveTextColor: string;
  hoverBackground: string;
  hoverColor: string;
  activeBackground: string;
  activeColor: string;
  dividerWidthPx: number;
  showRoutinesLabel: boolean;
};

const VIEW_OPTIONS: ViewOption[] = [
  { view: 'canvas', icon: 'map' },
  { view: 'boards', icon: 'kanban' },
  { view: 'kanban', icon: 'view-columns' },
  { view: 'flows', icon: 'flows' },
  { view: 'focus-board', icon: 'view-columns' },
  { view: 'learning-studio', icon: 'academic-cap' },
];

const FLOATING_CONTROLS_PADDING = '7px 11px 7px 7px';

const VARIANT_METRICS: Record<WorkspaceControlsBarVariant, VariantMetrics> = {
  floating: {
    rootGap: '0',
    groupGap: '5px',
    iconButtonSizePx: 36,
    iconSizePx: 15,
    iconStrokeWidth: 2.2,
    iconButtonRadiusPx: 10,
    routinesHeightPx: 36,
    routinesPadding: '0 12px',
    routinesRadiusPx: 10,
    routinesIconSizePx: 16,
    routinesIconStrokeWidth: 2.2,
    routinesLabelFontSizePx: 12.5,
    dividerHeightPx: 20,
    dividerMargin: '0 7px',
    dividerColor: 'color-mix(in srgb, var(--border-strong) 45%, transparent)',
    inactiveIconColor: 'var(--text-muted)',
    inactiveTextColor: 'var(--text-secondary)',
    hoverBackground: 'var(--surface-hover)',
    hoverColor: 'var(--text-primary)',
    activeBackground: 'var(--interactive-primary-subtle)',
    activeColor: 'var(--interactive-primary-foreground)',
    dividerWidthPx: 1,
    showRoutinesLabel: true,
  },
  header: {
    rootGap: '4px',
    groupGap: '2px',
    iconButtonSizePx: 30,
    iconSizePx: 14,
    iconStrokeWidth: 1.8,
    iconButtonRadiusPx: 8,
    routinesHeightPx: 30,
    routinesPadding: '0 12px',
    routinesRadiusPx: 8,
    routinesIconSizePx: 15,
    routinesIconStrokeWidth: 1.8,
    routinesLabelFontSizePx: 12,
    dividerHeightPx: 16,
    dividerMargin: '0 4px',
    dividerColor: 'color-mix(in srgb, var(--border-strong) 95%, transparent)',
    inactiveIconColor: 'var(--text-muted)',
    inactiveTextColor: 'var(--text-secondary)',
    hoverBackground: 'var(--surface-hover)',
    hoverColor: 'var(--text-primary)',
    activeBackground: 'var(--interactive-primary-subtle)',
    activeColor: 'var(--interactive-primary-foreground)',
    dividerWidthPx: 1,
    showRoutinesLabel: true,
  },
  sidebar: {
    rootGap: `${SIDEBAR_TOKENS.controlGapPx}px`,
    groupGap: `${SIDEBAR_TOKENS.controlGapPx}px`,
    iconButtonSizePx: SIDEBAR_TOKENS.railButtonSizePx,
    iconSizePx: 14,
    iconStrokeWidth: 1.8,
    iconButtonRadiusPx: SIDEBAR_TOKENS.railButtonRadiusPx,
    routinesHeightPx: SIDEBAR_TOKENS.railButtonSizePx,
    routinesPadding: '0',
    routinesRadiusPx: SIDEBAR_TOKENS.railButtonRadiusPx,
    routinesIconSizePx: 15,
    routinesIconStrokeWidth: 1.8,
    routinesLabelFontSizePx: 12,
    dividerHeightPx: 1,
    dividerMargin: '0',
    dividerColor: 'color-mix(in srgb, var(--border-default) 85%, transparent)',
    inactiveIconColor: 'var(--text-muted)',
    inactiveTextColor: 'var(--text-secondary)',
    hoverBackground: 'var(--surface-hover)',
    hoverColor: 'var(--text-primary)',
    activeBackground: 'var(--interactive-primary-subtle)',
    activeColor: 'var(--interactive-primary-foreground)',
    dividerWidthPx: SIDEBAR_TOKENS.dividerWidthPx,
    showRoutinesLabel: false,
  },
};

export class WorkspaceControlsBar {
  public readonly element: HTMLDivElement;
  public readonly shouldRender: boolean;
  private readonly runtime: AppRuntime;
  private readonly i18n: I18nService;
  private readonly variant: WorkspaceControlsBarVariant;
  private readonly metrics: VariantMetrics;
  private readonly routinesModal: HabitsQuickModal | null;
  private readonly notesModal: NotesQuickModal | null;
  private readonly viewButtons = new Map<WorkspaceView, HTMLButtonElement>();
  private readonly timeClusteringButton: HTMLButtonElement | null;
  private readonly notesButton: HTMLButtonElement | null;
  private readonly chatButton: HTMLButtonElement | null;
  private readonly energyControl: EnergySelectorControl | null;
  private viewGroup: HTMLDivElement | null = null;
  private routinesButton: HTMLButtonElement | null = null;
  private routinesLabel: HTMLSpanElement | null = null;
  private activeView: WorkspaceView;
  private chatOpen: boolean;
  private routinesOpen = false;
  private notesOpen = false;
  private routinesStatus: HabitsQuickStatusSnapshot = {
    openCount: 0,
    completedCount: 0,
    totalDue: 0,
    archivedCount: 0,
    activeCount: 0,
  };
  private timeClusteringOpen: boolean;
  private timeClusteringLayoutMode: TimeClusteringLayoutMode;
  private disposeRuntimeSubscription: (() => void) | null = null;

  constructor(options: WorkspaceControlsBarOptions) {
    this.runtime = options.runtime ?? createAppRuntime();
    this.i18n = this.runtime.i18n;
    this.variant = options.variant ?? 'floating';
    this.metrics = VARIANT_METRICS[this.variant];
    this.activeView = options.initialView;
    this.chatOpen = options.initialChatOpen ?? false;
    this.timeClusteringOpen = options.initialTimeClusteringOpen ?? false;
    this.timeClusteringLayoutMode =
      options.initialTimeClusteringLayoutMode ?? 'docked-left';

    const showBoards = options.showBoards ?? false;
    const showKanban = options.showKanban ?? true;
    const showFlows = options.showFlows ?? false;
    const showFocusBoard = options.showFocusBoard ?? false;
    const showLearningStudio = options.showLearningStudio ?? false;
    const showTimeClustering = options.showTimeClustering ?? true;
    const showRoutines = options.showRoutines ?? true;
    const showNotes = options.showNotes ?? true;
    const showChat = options.showChat ?? true;
    const showEnergy = options.showEnergy ?? true;
    const viewOptions = VIEW_OPTIONS.filter((option) => {
      if (option.view === 'boards') return showBoards;
      if (option.view === 'kanban') return showKanban;
      if (option.view === 'flows') return showFlows;
      if (option.view === 'focus-board') return showFocusBoard;
      if (option.view === 'learning-studio') return showLearningStudio;
      return true;
    });
    const shouldRenderViewGroup = viewOptions.length > 1;
    this.shouldRender = true;

    this.element = document.createElement('div');
    this.applyRootStyles();

    const appendSection = (node: HTMLElement): void => {
      if (this.element.childElementCount > 0) {
        this.element.appendChild(this.createDivider());
      }
      this.element.appendChild(node);
    };

    this.timeClusteringButton = showTimeClustering
      ? this.createIconButton({
          label: this.i18n.t('workspaceControls.toggleTimeClusteringPanel'),
          icon: 'rectangle-stack',
          title: this.i18n.t('workspaceControls.timeClustering'),
        })
      : null;
    this.timeClusteringButton?.addEventListener('click', () => {
      emitTimeClusteringToggleRequested();
    });
    if (this.timeClusteringButton) {
      appendSection(this.timeClusteringButton);
    }

    if (shouldRenderViewGroup) {
      const group = document.createElement('div');
      group.setAttribute('role', 'radiogroup');
      group.setAttribute(
        'aria-label',
        this.i18n.t('workspaceControls.workspaceView')
      );
      if (this.variant === 'sidebar') {
        group.className = 'flex flex-col items-center gap-1.5';
      } else {
        group.style.display = 'flex';
        group.style.flexDirection = 'row';
        group.style.alignItems = 'center';
        group.style.gap = this.metrics.groupGap;
      }

      viewOptions.forEach((option) => {
        const label = this.getViewLabel(option.view);
        const button = this.createIconButton({
          label,
          icon: option.icon,
          title: label,
        });
        button.dataset.view = option.view;
        button.setAttribute('role', 'radio');
        button.addEventListener('click', () => {
          if (this.activeView === option.view && !this.timeClusteringOpen) {
            return;
          }
          emitWorkspaceViewChangeRequested(option.view);
        });
        this.viewButtons.set(option.view, button);
        group.appendChild(button);
      });

      this.viewGroup = group;
      appendSection(group);
    }

    this.routinesModal = showRoutines
      ? new HabitsQuickModal(undefined, this.runtime, {
          onOpenChange: (open) => this.syncRoutinesButtonState(open),
          onStatusChange: (snapshot) => this.syncRoutinesStatus(snapshot),
        })
      : null;
    if (showRoutines) {
      this.routinesButton = this.createRoutinesButton(() =>
        this.routinesModal?.open()
      );
      this.syncRoutinesButtonState(false);
      this.syncRoutinesStatus(this.routinesStatus);
      appendSection(this.routinesButton);
    }

    this.notesModal = showNotes
      ? new NotesQuickModal(undefined, this.runtime, {
          onOpenChange: (open) => this.syncNotesButtonState(open),
        })
      : null;
    this.notesButton = showNotes
      ? this.createIconButton({
          label: this.i18n.t('workspaceControls.openNotes'),
          icon: 'document',
          title: this.i18n.t('workspaceControls.notes'),
        })
      : null;
    this.notesButton?.addEventListener('click', () => {
      this.notesModal?.open();
    });
    if (this.notesButton) {
      this.syncNotesButtonState(false);
      appendSection(this.notesButton);
    }

    this.energyControl = showEnergy
      ? new EnergySelectorControl({
          runtime: this.runtime,
          variant: this.variant,
        })
      : null;
    if (this.energyControl && this.variant !== 'sidebar') {
      appendSection(this.energyControl.element);
    }

    this.chatButton = showChat
      ? this.createIconButton({
          label: this.i18n.t('workspaceControls.toggleAiAssistantPanel'),
          icon: 'chat-bubble-left',
          title: this.i18n.t('workspaceControls.aiAssistant'),
        })
      : null;
    this.chatButton?.addEventListener('click', () => {
      emitAiAssistantToggleRequested();
    });
    if (this.chatButton) {
      appendSection(this.chatButton);
    }

    if (this.energyControl && this.variant === 'sidebar') {
      appendSection(this.energyControl.element);
    }

    if (options.trailingAccessory) {
      appendSection(options.trailingAccessory);
    }

    this.disposeRuntimeSubscription = this.runtime.subscribe(
      () => this.refreshFromRuntime(),
      { emitCurrent: true }
    );
    this.syncButtons();
  }

  public destroy(): void {
    this.disposeRuntimeSubscription?.();
    this.disposeRuntimeSubscription = null;
    this.energyControl?.destroy();
    this.routinesModal?.destroy();
    this.notesModal?.destroy();
  }

  public setActiveView(view: WorkspaceView): void {
    this.activeView = view;
    this.syncButtons();
  }

  public setChatOpen(open: boolean): void {
    this.chatOpen = open;
    this.syncButtons();
  }

  public prime(): void {
    this.routinesModal?.prime();
    this.notesModal?.prime();
  }

  public setTimeClusteringOpen(open: boolean): void {
    this.timeClusteringOpen = open;
    this.syncButtons();
  }

  public setTimeClusteringLayoutMode(mode: TimeClusteringLayoutMode): void {
    this.timeClusteringLayoutMode = mode;
    this.syncButtons();
  }

  private applyRootStyles(): void {
    if (this.variant === 'sidebar') {
      this.element.className = 'flex w-full flex-col items-center gap-1.5';
      this.element.style.fontFamily = 'Poppins, sans-serif';
      return;
    }

    this.element.style.display = 'flex';
    this.element.style.flexDirection = 'row';
    this.element.style.alignItems = 'center';
    this.element.style.gap = this.metrics.rootGap;
    this.element.style.fontFamily = 'Poppins, sans-serif';

    if (this.variant === 'floating') {
      this.element.style.padding = FLOATING_CONTROLS_PADDING;
      this.element.style.border = '1px solid var(--border-strong)';
      this.element.style.borderRadius = '15px';
      this.element.style.background = 'var(--surface-overlay)';
      this.element.style.backdropFilter = 'none';
      this.element.style.boxShadow = 'var(--shadow-surface)';
      this.element.style.pointerEvents = 'auto';
      return;
    }

    this.element.style.height = '100%';
    this.element.style.minWidth = '0';
    this.element.style.flexShrink = '1';
  }

  private createIconButton(options: {
    label: string;
    icon: IconName;
    title: string;
  }): HTMLButtonElement {
    if (this.variant === 'sidebar') {
      return createSidebarRailButton({
        icon: options.icon,
        title: options.title,
        ariaLabel: options.label,
      });
    }

    const button = document.createElement('button');
    button.type = 'button';
    button.title = options.title;
    button.setAttribute('aria-label', options.label);
    button.style.border = 'none';
    button.style.borderRadius = `${this.metrics.iconButtonRadiusPx}px`;
    button.style.display = 'inline-flex';
    button.style.alignItems = 'center';
    button.style.justifyContent = 'center';
    button.style.width = `${this.metrics.iconButtonSizePx}px`;
    button.style.height = `${this.metrics.iconButtonSizePx}px`;
    button.style.padding = '0';
    button.style.cursor = 'pointer';
    button.style.background = 'transparent';
    button.style.color = this.metrics.inactiveIconColor;
    button.style.transition = CONTROL_TRANSITION;
    button.addEventListener('mouseenter', () => {
      if (button.dataset.active === 'true') return;
      button.style.background = this.metrics.hoverBackground;
      button.style.color = this.metrics.hoverColor;
    });
    button.addEventListener('mouseleave', () => {
      if (button.dataset.active === 'true') {
        button.style.background = this.metrics.activeBackground;
        button.style.color = this.metrics.activeColor;
        return;
      }
      button.style.background = 'transparent';
      button.style.color = this.metrics.inactiveIconColor;
    });

    const icon = createIcon(options.icon, {
      size: this.metrics.iconSizePx,
      strokeWidth: this.metrics.iconStrokeWidth,
    });
    icon.setAttribute('aria-hidden', 'true');
    button.appendChild(icon);
    return button;
  }

  private createRoutinesButton(onClick: () => void): HTMLButtonElement {
    this.routinesLabel = null;
    if (this.variant === 'sidebar') {
      return createSidebarRailButton({
        icon: 'check-circle',
        title: this.i18n.t('workspaceControls.routines'),
        ariaLabel: this.i18n.t('workspaceControls.openRoutines'),
        onClick: () => onClick(),
      });
    }

    const button = document.createElement('button');
    button.type = 'button';
    button.title = this.i18n.t('workspaceControls.routines');
    button.setAttribute(
      'aria-label',
      this.i18n.t('workspaceControls.openRoutines')
    );
    button.style.border = 'none';
    button.style.borderRadius = `${this.metrics.routinesRadiusPx}px`;
    button.style.display = 'inline-flex';
    button.style.alignItems = 'center';
    button.style.justifyContent = 'center';
    button.style.gap = '6px';
    button.style.width = 'auto';
    button.style.height = `${this.metrics.routinesHeightPx}px`;
    button.style.padding = this.metrics.routinesPadding;
    button.style.cursor = 'pointer';
    button.style.background = 'transparent';
    button.style.color = this.metrics.inactiveTextColor;
    button.style.transition = CONTROL_TRANSITION;
    button.addEventListener('mouseenter', () => {
      button.style.background = this.metrics.hoverBackground;
      button.style.color = this.metrics.hoverColor;
    });
    button.addEventListener('mouseleave', () => {
      button.style.background = 'transparent';
      button.style.color = this.metrics.inactiveTextColor;
    });
    button.addEventListener('click', onClick);

    const icon = createIcon('check-circle', {
      size: this.metrics.routinesIconSizePx,
      strokeWidth: this.metrics.routinesIconStrokeWidth,
    });
    icon.setAttribute('aria-hidden', 'true');
    button.appendChild(icon);
    if (this.metrics.showRoutinesLabel) {
      const label = document.createElement('span');
      label.textContent = this.i18n.t('workspaceControls.routines');
      label.style.fontSize = `${this.metrics.routinesLabelFontSizePx}px`;
      label.style.fontWeight = '600';
      label.style.lineHeight = '1';
      this.routinesLabel = label;
      button.appendChild(label);
    }
    return button;
  }

  private refreshFromRuntime(): void {
    this.refreshTranslations();
    this.syncButtons();
  }

  private refreshTranslations(): void {
    this.viewGroup?.setAttribute(
      'aria-label',
      this.i18n.t('workspaceControls.workspaceView')
    );
    this.viewButtons.forEach((button, view) => {
      const label = this.getViewLabel(view);
      button.title = label;
      button.setAttribute('aria-label', label);
    });
    if (this.routinesButton) {
      this.routinesButton.title = this.i18n.t('workspaceControls.routines');
      this.routinesButton.setAttribute(
        'aria-label',
        this.i18n.t('workspaceControls.openRoutines')
      );
    }
    if (this.routinesLabel) {
      this.routinesLabel.textContent = this.i18n.t(
        'workspaceControls.routines'
      );
    }
    if (this.timeClusteringButton) {
      this.timeClusteringButton.title = this.i18n.t(
        'workspaceControls.timeClustering'
      );
      this.timeClusteringButton.setAttribute(
        'aria-label',
        this.i18n.t('workspaceControls.toggleTimeClusteringPanel')
      );
    }
    if (this.notesButton) {
      this.notesButton.title = this.i18n.t('workspaceControls.notes');
      this.notesButton.setAttribute(
        'aria-label',
        this.i18n.t('workspaceControls.openNotes')
      );
    }
    if (this.chatButton) {
      this.chatButton.title = this.i18n.t('workspaceControls.aiAssistant');
      this.chatButton.setAttribute(
        'aria-label',
        this.i18n.t('workspaceControls.toggleAiAssistantPanel')
      );
    }
  }

  private getViewLabel(view: WorkspaceView): string {
    if (view === 'boards') {
      return this.i18n.t('workspaceControls.boards');
    }
    if (view === 'kanban') {
      return this.i18n.t('workspaceControls.kanban');
    }
    if (view === 'flows') {
      return this.i18n.t('workspaceControls.flows');
    }
    if (view === 'focus-board') {
      return this.i18n.t('workspaceControls.focusBoard');
    }
    if (view === 'learning-studio') {
      return this.i18n.t('workspaceControls.learningStudio');
    }
    return this.i18n.t('workspaceControls.canvas');
  }

  private createDivider(): HTMLSpanElement {
    if (this.variant === 'sidebar') {
      return createSidebarDivider();
    }

    const divider = document.createElement('span');
    divider.setAttribute('aria-hidden', 'true');
    divider.style.display = 'block';
    divider.style.width = `${this.metrics.dividerWidthPx}px`;
    divider.style.height = `${this.metrics.dividerHeightPx}px`;
    divider.style.margin = this.metrics.dividerMargin;
    divider.style.background = this.metrics.dividerColor;
    divider.style.alignSelf = 'center';
    return divider;
  }

  private syncButtons(): void {
    const suppressBaseViewActiveState =
      this.timeClusteringOpen && this.timeClusteringLayoutMode === 'fullscreen';
    this.viewButtons.forEach((button, view) => {
      const isActive = !suppressBaseViewActiveState && this.activeView === view;
      button.setAttribute('aria-checked', isActive ? 'true' : 'false');
      button.setAttribute('aria-disabled', 'false');
      if (this.variant === 'sidebar') {
        setSidebarRailButtonActive(button, isActive);
        return;
      }
      button.dataset.active = isActive ? 'true' : 'false';
      button.style.background = isActive
        ? this.metrics.activeBackground
        : 'transparent';
      button.style.color = isActive
        ? this.metrics.activeColor
        : this.metrics.inactiveIconColor;
    });

    if (this.timeClusteringButton) {
      const isActive = this.timeClusteringOpen;
      if (this.variant === 'sidebar') {
        setSidebarRailButtonActive(this.timeClusteringButton, isActive);
      } else {
        this.timeClusteringButton.dataset.active = isActive ? 'true' : 'false';
        this.timeClusteringButton.style.background = isActive
          ? this.metrics.activeBackground
          : 'transparent';
        this.timeClusteringButton.style.color = isActive
          ? this.metrics.activeColor
          : this.metrics.inactiveIconColor;
      }
    }

    if (this.chatButton) {
      if (this.variant === 'sidebar') {
        setSidebarRailButtonActive(this.chatButton, this.chatOpen);
      } else {
        this.chatButton.dataset.active = this.chatOpen ? 'true' : 'false';
        this.chatButton.style.background = this.chatOpen
          ? this.metrics.activeBackground
          : 'transparent';
        this.chatButton.style.color = this.chatOpen
          ? this.metrics.activeColor
          : this.metrics.inactiveIconColor;
      }
    }

    this.syncRoutinesButtonState(this.routinesOpen);
    this.syncNotesButtonState(this.notesOpen);
  }

  private syncRoutinesButtonState(open: boolean): void {
    this.routinesOpen = open;
    if (!this.routinesButton) return;
    if (this.variant === 'sidebar') {
      setSidebarRailButtonActive(this.routinesButton, open);
      return;
    }
    this.routinesButton.dataset.active = open ? 'true' : 'false';
    this.routinesButton.style.background = open
      ? this.metrics.activeBackground
      : 'transparent';
    this.routinesButton.style.color = open
      ? this.metrics.activeColor
      : this.metrics.inactiveTextColor;
  }

  private syncRoutinesStatus(snapshot: HabitsQuickStatusSnapshot): void {
    this.routinesStatus = snapshot;
    if (!this.routinesButton) return;
    const badge = setSidebarRailButtonBadge(
      this.routinesButton,
      snapshot.openCount > 0
        ? {
            variant: 'count',
            tone: 'success',
            value: snapshot.openCount,
            max: 9,
          }
        : null
    );
    if (badge) {
      badge.dataset.role =
        this.variant === 'sidebar'
          ? 'workspace-sidebar-routines-badge'
          : 'workspace-controls-routines-badge';
    }
  }

  private syncNotesButtonState(open: boolean): void {
    this.notesOpen = open;
    if (!this.notesButton) return;
    if (this.variant === 'sidebar') {
      setSidebarRailButtonActive(this.notesButton, open);
      return;
    }
    this.notesButton.dataset.active = open ? 'true' : 'false';
    this.notesButton.style.background = open
      ? this.metrics.activeBackground
      : 'transparent';
    this.notesButton.style.color = open
      ? this.metrics.activeColor
      : this.metrics.inactiveIconColor;
  }
}
