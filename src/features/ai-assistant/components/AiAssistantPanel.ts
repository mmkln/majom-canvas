import {
  createIconButton,
  MenuButton,
  createSurface,
  createTextButton,
  setIconButtonLoading,
  setTextButtonState,
} from '../../../ui-lib/src/hud/index.ts';
import { createIcon, type IconName } from '../../../ui-lib/src/hud/icons.ts';
import { ComponentFactory } from '../../../ui-lib/src/core/ComponentFactory.ts';
import { AiAssistantMarkdownRenderer } from '../rendering/AiAssistantMarkdownRenderer.ts';
import {
  buildAiAssistantActionEntryModel,
  buildAiAssistantGroupedActionCardModel,
  type AiAssistantActionCardModel,
  type AiAssistantAtomicCreateCardModel,
  type AiAssistantRelationCardModel,
  type AiAssistantUpdateCardModel,
  type AiAssistantCreateGoalsCardModel,
  type AiAssistantBlueprintCardModel,
  type AiAssistantActionButtonModel,
  type AiAssistantActionEntryModel,
  type AiAssistantGroupedActionCardModel,
  getAiAssistantFindingSeverityBadgeTone,
  getAiAssistantReadinessBadgeTone,
  groupAiAssistantActionsForRender,
} from '../rendering/AiAssistantStructuredResultModel.ts';
import {
  createActionEyebrow,
  createActionInlineLabel,
  createActionInlineValue,
  createActionSectionHeading,
  createActionTag as createActionTagElement,
  createActionTextParagraph as createActionTextParagraphElement,
  setAiActionComponentName,
} from './AiAssistantActionUiPrimitives.ts';
import {
  applyGroupedActionEntryStyles,
  createActionAccentedSection,
  createActionCardSurface,
  createActionImportantMetaBlock,
  createActionInlineSection,
  createActionSurfaceSection,
} from './AiAssistantActionUiBlocks.ts';
import { AI_ASSISTANT_ACTION_TOKENS } from './AiAssistantActionUiTokens.ts';
import {
  getAiAssistantContextModeLabel,
  getAiAssistantContextModeOptions,
  type AiAssistantContextMode,
} from '../services/AiAssistantContextMode.ts';
import { AiAssistantSessionController } from '../services/AiAssistantSessionController.ts';
import type {
  AiAssistantMessage,
  AiAssistantReplyProgress,
} from '../services/AiAssistantTypes.ts';
import type { WorkspaceView } from '../../shell/WorkspaceView.ts';
import {
  type AiAssistantAction,
  type AiAssistantActionExecutionHandler,
  type AiAssistantReviewFindings,
} from '../aiAssistantActions.ts';
import {
  WORKSPACE_VIEW_CHANGED_EVENT,
  isWorkspaceViewChangedDetail,
} from '../../shell/workspaceEvents.ts';
import {
  FULL_BLEED_ISLAND_CHROME,
  MULTI_ISLAND_CHROME,
  applyIslandFrame,
} from '../../shell/islandChrome.ts';
import {
  emitAiAssistantToggleRequested,
  AI_ASSISTANT_CONTEXT_CHANGED_EVENT,
  isAiAssistantContextDetail,
  type AiAssistantCanvasElement,
} from '../aiAssistantEvents.ts';
import { getAiAssistantSelectedItems } from '../services/AiAssistantContent.ts';
import type { AiAssistantPreparedSubmission } from '../services/AiAssistantPreparedSubmission.ts';
import {
  type AppRuntime,
  createAppRuntime,
} from '../../../app-runtime/index.ts';
import type { I18nService } from '../../../i18n/index.ts';

type AiAssistantPanelOptions = {
  controller: AiAssistantSessionController;
  runtime?: AppRuntime;
  widthPx?: number;
  executeAction?: AiAssistantActionExecutionHandler;
};

const CHAT_AUTO_SCROLL_THRESHOLD_PX = 40;
const CHAT_PANEL_BORDER = '1px solid rgba(234, 238, 245, 1)';
const CHAT_PANEL_SECTION_BORDER =
  '1px solid color-mix(in srgb, var(--border-default) 72%, transparent)';
const CHAT_PANEL_SURFACE_BORDER =
  '1px solid color-mix(in srgb, var(--border-default) 82%, transparent)';
const CHAT_PANEL_SUBTLE_BORDER =
  '1px solid color-mix(in srgb, var(--border-default) 78%, transparent)';
const CHAT_PANEL_BACKGROUND = 'var(--surface-base)';
const CHAT_PANEL_SUBTLE_BACKGROUND =
  'color-mix(in srgb, var(--surface-hover) 92%, transparent)';
const CHAT_PANEL_SURFACE_RADIUS_PX = 0;
const CHAT_FONT_SIZE_LABEL = '12px';
const CHAT_FONT_SIZE_META = '13px';
const CHAT_FONT_SIZE_BODY = '14px';
const CHAT_TEXT_PRIMARY = 'var(--text-primary)';
const CHAT_TEXT_BODY = 'var(--text-secondary)';
const CHAT_TEXT_SECONDARY = 'var(--text-secondary)';
const CHAT_TEXT_MUTED = 'var(--text-muted)';
const CHAT_TEXT_SUBTLE = 'var(--text-muted)';

export class AiAssistantPanel {
  private readonly runtime: AppRuntime;
  private readonly i18n: I18nService;
  private readonly container: HTMLElement;
  private readonly panel: HTMLDivElement;
  private readonly widthPx: number;
  private readonly header: HTMLDivElement;
  private readonly panelToggleButton: HTMLButtonElement;
  private readonly contextCard: HTMLDivElement;
  private readonly contextTitle: HTMLParagraphElement;
  private readonly contextMeta: HTMLParagraphElement;
  private readonly quickActionsSection: HTMLDivElement;
  private readonly quickActionsRow: HTMLDivElement;
  private readonly messagesFrame: HTMLDivElement;
  private readonly messagesViewport: HTMLDivElement;
  private readonly scrollToBottomButton: HTMLButtonElement;
  private readonly messagesToolsRow: HTMLDivElement;
  private readonly messagesList: HTMLDivElement;
  private readonly composerInput: HTMLTextAreaElement;
  private readonly composerHint: HTMLButtonElement;
  private readonly pendingConfirmationBar: HTMLDivElement;
  private readonly pendingConfirmationMeta: HTMLParagraphElement;
  private readonly pendingConfirmationTitle: HTMLParagraphElement;
  private readonly pendingConfirmationButton: HTMLButtonElement;
  private readonly contextModeControl: HTMLDivElement;
  private readonly contextModeMenuButton: MenuButton;
  private readonly clearButton: HTMLButtonElement;
  private readonly sendButton: HTMLButtonElement;
  private readonly chatController: AiAssistantSessionController;
  private readonly markdownRenderer: AiAssistantMarkdownRenderer;
  private readonly executeAction?:
    | AiAssistantActionExecutionHandler
    | undefined;
  private unsubscribeController: (() => void) | null = null;
  private disposeRuntimeSubscription: (() => void) | null = null;
  private copyFeedback: {
    messageId: string;
    status: 'copied' | 'failed';
  } | null = null;
  private readonly collapsedActionMessages = new Map<string, boolean>();
  private mounted = false;
  private stickMessagesToBottom = true;
  private currentPendingConfirmation: ReturnType<
    AiAssistantSessionController['getState']
  >['pendingConfirmation'] = null;
  private copyFeedbackTimer: number | null = null;

  private readonly workspaceViewChangedHandler = (event: Event): void => {
    const customEvent = event as CustomEvent<unknown>;
    if (!isWorkspaceViewChangedDetail(customEvent.detail)) return;
    this.chatController.setView(customEvent.detail.view);
  };

  private readonly chatContextChangedHandler = (event: Event): void => {
    const customEvent = event as CustomEvent<unknown>;
    if (!isAiAssistantContextDetail(customEvent.detail)) return;
    this.chatController.setContext(customEvent.detail);
  };

  private readonly messagesViewportScrollHandler = (): void => {
    this.stickMessagesToBottom = this.isMessagesViewportNearBottom();
    this.updateScrollToBottomButtonVisibility();
  };

  constructor(options: AiAssistantPanelOptions) {
    this.runtime = options.runtime ?? createAppRuntime();
    this.i18n = this.runtime.i18n;
    this.widthPx = options.widthPx ?? 390;
    this.executeAction = options.executeAction;
    this.chatController = options.controller;
    this.markdownRenderer = new AiAssistantMarkdownRenderer();
    this.container = document.createElement('div');
    this.container.id = 'ai-assistant-panel';
    this.container.style.boxSizing = 'border-box';
    this.container.style.position = 'fixed';
    this.container.style.width = `${this.widthPx}px`;
    this.container.style.zIndex = '38';
    this.container.style.display = 'none';
    this.applyIslandContainerStyles();

    this.panel = document.createElement('div');
    this.panel.style.height = '100%';
    this.panel.style.display = 'flex';
    this.panel.style.flexDirection = 'column';
    this.panel.style.fontFamily = 'Poppins, sans-serif';
    this.panel.style.background = 'transparent';

    this.header = document.createElement('div');
    this.header.style.padding = '12px 18px';
    this.header.style.borderBottom = CHAT_PANEL_SECTION_BORDER;
    this.header.style.background = 'transparent';
    this.header.style.display = 'flex';
    this.header.style.flexDirection = 'column';
    this.header.style.gap = '4px';

    const headerTopRow = document.createElement('div');
    headerTopRow.style.display = 'flex';
    headerTopRow.style.alignItems = 'center';
    headerTopRow.style.justifyContent = 'space-between';
    headerTopRow.style.gap = '12px';

    const brand = document.createElement('div');
    brand.style.display = 'flex';
    brand.style.alignItems = 'center';
    brand.style.gap = '8px';
    brand.style.minWidth = '0';

    this.panelToggleButton = createIconButton({
      icon: 'chat-bubble-left',
      size: 'sm',
      tone: 'text',
      className:
        'bg-primary-subtle text-primary-emphasis hover:bg-primary-subtle hover:text-primary-emphasis',
      title: this.i18n.t('header.toggleAiAssistantPanel'),
      ariaLabel: this.i18n.t('header.toggleAiAssistantPanel'),
      onClick: () => emitAiAssistantToggleRequested(false),
    });
    this.panelToggleButton.dataset.role = 'ai-assistant-panel-toggle-button';
    this.panelToggleButton.dataset.selected = 'true';
    this.panelToggleButton.setAttribute('aria-pressed', 'true');
    this.panelToggleButton.setAttribute('aria-current', 'true');
    this.panelToggleButton.style.flex = '0 0 auto';

    this.contextTitle = document.createElement('p');
    this.contextTitle.style.margin = '0';
    this.contextTitle.style.fontSize = '13px';
    this.contextTitle.style.fontWeight = '600';
    this.contextTitle.style.lineHeight = '1.4';
    this.contextTitle.style.color = CHAT_TEXT_PRIMARY;
    this.contextTitle.style.flex = '1';
    this.contextTitle.style.minWidth = '0';
    this.contextTitle.style.whiteSpace = 'nowrap';
    this.contextTitle.style.overflow = 'hidden';
    this.contextTitle.style.textOverflow = 'ellipsis';
    this.contextTitle.textContent = this.i18n.t('aiChat.title');
    brand.append(this.panelToggleButton, this.contextTitle);

    this.contextMeta = document.createElement('p');
    this.contextMeta.style.margin = '0';
    this.contextMeta.style.fontSize = CHAT_FONT_SIZE_META;
    this.contextMeta.style.lineHeight = '1.45';
    this.contextMeta.style.color = CHAT_TEXT_SECONDARY;
    this.contextMeta.style.paddingLeft = '24px';
    this.contextMeta.style.whiteSpace = 'nowrap';
    this.contextMeta.style.overflow = 'hidden';
    this.contextMeta.style.textOverflow = 'ellipsis';

    this.contextCard = document.createElement('div');
    this.contextCard.style.minWidth = '0';
    this.contextCard.style.display = 'flex';
    this.contextCard.style.flexDirection = 'column';
    this.contextCard.append(this.contextMeta);

    this.quickActionsSection = document.createElement('div');
    this.quickActionsSection.style.padding = '12px 18px 14px';
    this.quickActionsSection.style.borderBottom = 'none';
    this.quickActionsSection.style.background = 'transparent';

    this.quickActionsRow = document.createElement('div');
    this.quickActionsRow.style.display = 'flex';
    this.quickActionsRow.style.flexWrap = 'wrap';
    this.quickActionsRow.style.gap = '10px';
    this.quickActionsSection.appendChild(this.quickActionsRow);

    this.messagesFrame = document.createElement('div');
    this.messagesFrame.style.position = 'relative';
    this.messagesFrame.style.display = 'flex';
    this.messagesFrame.style.flex = '1';
    this.messagesFrame.style.minHeight = '0';

    this.messagesViewport = document.createElement('div');
    this.messagesViewport.style.flex = '1';
    this.messagesViewport.style.minHeight = '0';
    this.messagesViewport.style.overflowY = 'auto';
    this.messagesViewport.style.padding = '18px 18px 24px';
    this.messagesViewport.style.background = 'transparent';
    this.messagesToolsRow = document.createElement('div');
    this.messagesToolsRow.style.display = 'none';
    this.messagesToolsRow.style.alignItems = 'center';
    this.messagesToolsRow.style.justifyContent = 'flex-end';
    this.messagesToolsRow.style.flexShrink = '0';

    this.messagesList = document.createElement('div');
    this.messagesList.style.display = 'flex';
    this.messagesList.style.flexDirection = 'column';
    this.messagesList.style.gap = '16px';
    this.messagesViewport.appendChild(this.messagesList);

    this.scrollToBottomButton = this.createQuietIconButton({
      icon: 'arrow-down',
      title: this.i18n.t('aiChat.scrollToLatest'),
      ariaLabel: this.i18n.t('aiChat.scrollToLatest'),
      className: '!h-[34px] !w-[34px] !border-border !bg-card/95 shadow-none',
      onClick: () => {
        this.pinMessagesToBottom();
        this.scrollMessagesToBottom('smooth');
      },
    });
    this.scrollToBottomButton.style.position = 'absolute';
    this.scrollToBottomButton.style.left = '50%';
    this.scrollToBottomButton.style.bottom = '16px';
    this.scrollToBottomButton.style.display = 'none';
    this.scrollToBottomButton.style.alignItems = 'center';
    this.scrollToBottomButton.style.justifyContent = 'center';
    this.scrollToBottomButton.style.zIndex = '1';
    this.scrollToBottomButton.style.transform = 'translate(-50%, 6px)';
    this.scrollToBottomButton.style.transition =
      'opacity 140ms ease, transform 140ms ease';
    this.messagesFrame.append(this.messagesViewport, this.scrollToBottomButton);

    const composer = document.createElement('div');
    composer.style.padding = '14px 18px 18px';
    composer.style.display = 'flex';
    composer.style.flexDirection = 'column';
    composer.style.gap = '12px';
    composer.style.borderTop = CHAT_PANEL_SECTION_BORDER;
    composer.style.background = 'transparent';

    this.pendingConfirmationBar = this.createSubtleSurface(18);
    this.pendingConfirmationBar.style.display = 'none';
    this.pendingConfirmationBar.style.alignItems = 'center';
    this.pendingConfirmationBar.style.justifyContent = 'space-between';
    this.pendingConfirmationBar.style.gap = '12px';
    this.pendingConfirmationBar.style.padding = '12px 14px';

    const pendingConfirmationText = document.createElement('div');
    pendingConfirmationText.style.display = 'flex';
    pendingConfirmationText.style.flexDirection = 'column';
    pendingConfirmationText.style.gap = '3px';
    pendingConfirmationText.style.minWidth = '0';
    pendingConfirmationText.style.flex = '1';

    this.pendingConfirmationMeta = document.createElement('p');
    this.pendingConfirmationMeta.style.margin = '0';
    this.pendingConfirmationMeta.style.fontSize = CHAT_FONT_SIZE_LABEL;
    this.pendingConfirmationMeta.style.fontWeight = '700';
    this.pendingConfirmationMeta.style.letterSpacing = '0.08em';
    this.pendingConfirmationMeta.style.textTransform = 'uppercase';
    this.pendingConfirmationMeta.style.color = CHAT_TEXT_MUTED;

    this.pendingConfirmationTitle = document.createElement('p');
    this.pendingConfirmationTitle.style.margin = '0';
    this.pendingConfirmationTitle.style.fontSize = CHAT_FONT_SIZE_META;
    this.pendingConfirmationTitle.style.fontWeight = '600';
    this.pendingConfirmationTitle.style.lineHeight = '1.45';
    this.pendingConfirmationTitle.style.color = CHAT_TEXT_PRIMARY;
    this.pendingConfirmationTitle.style.whiteSpace = 'nowrap';
    this.pendingConfirmationTitle.style.overflow = 'hidden';
    this.pendingConfirmationTitle.style.textOverflow = 'ellipsis';

    pendingConfirmationText.append(
      this.pendingConfirmationMeta,
      this.pendingConfirmationTitle
    );

    this.pendingConfirmationButton = this.createPrimaryPillButton({
      text: this.i18n.t('aiChat.actionButton.confirm'),
      title: this.i18n.t('aiChat.confirmPendingActions'),
      ariaLabel: this.i18n.t('aiChat.confirmPendingActions'),
      onClick: () => {
        void this.confirmPendingSuggestion();
      },
    });

    this.pendingConfirmationBar.append(
      pendingConfirmationText,
      this.pendingConfirmationButton
    );

    const composerInput = ComponentFactory.createTextarea({
      rows: 3,
      placeholder: this.i18n.t('aiChat.placeholder.canvas'),
    });
    this.composerInput = composerInput.getElement() as HTMLTextAreaElement;
    this.composerInput.style.resize = 'none';
    this.composerInput.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' || event.shiftKey) return;
      event.preventDefault();
      void this.submitCurrentPrompt();
    });

    const composerFooter = document.createElement('div');
    composerFooter.style.display = 'flex';
    composerFooter.style.alignItems = 'center';
    composerFooter.style.justifyContent = 'space-between';
    composerFooter.style.gap = '14px';

    const composerControls = document.createElement('div');
    composerControls.style.display = 'flex';
    composerControls.style.alignItems = 'center';
    composerControls.style.gap = '12px';

    const composerPrimaryActions = document.createElement('div');
    composerPrimaryActions.style.display = 'flex';
    composerPrimaryActions.style.alignItems = 'center';
    composerPrimaryActions.style.justifyContent = 'flex-end';
    composerPrimaryActions.style.gap = '8px';

    this.composerHint = this.createQuietIconButton({
      icon: 'exclamation-circle',
      title: this.i18n.t('aiChat.composerHint'),
      ariaLabel: this.i18n.t('aiChat.composerHint'),
      surface: 'plain',
      className: '!h-7 !w-7 !text-muted-foreground',
      onClick: (event) => {
        event.preventDefault();
      },
    });
    this.composerHint.style.flexShrink = '0';
    this.composerHint.style.cursor = 'help';

    this.contextModeMenuButton = new MenuButton({
      label: this.i18n.t('aiChat.contextMode.canvas'),
      title: this.i18n.t('aiChat.context.buttonTitle', {
        label: this.i18n.t('aiChat.contextMode.canvas'),
      }),
      ariaLabel: this.i18n.t('aiChat.context.buttonAria', {
        label: this.i18n.t('aiChat.contextMode.canvas'),
      }),
      size: 'xs',
      variant: 'plain',
      buttonClassName: '!min-w-[122px] !justify-between',
      placement: 'top-start',
      fallbackPlacements: ['top-end', 'bottom-start', 'bottom-end'],
      gap: 6,
      margin: 8,
      lockPlacementAfterOpen: true,
    });
    this.contextModeControl = this.contextModeMenuButton.element;
    this.contextModeControl.style.flexShrink = '0';

    this.clearButton = this.createQuietIconButton({
      icon: 'trash',
      title: this.i18n.t('aiChat.clearChat'),
      ariaLabel: this.i18n.t('aiChat.clearChat'),
      surface: 'plain',
      className: '!h-7 !w-7 !text-muted-foreground',
      onClick: () => {
        this.pinMessagesToBottom();
        this.chatController.clearConversation();
        this.resetCopyFeedback();
      },
    });
    this.messagesToolsRow.appendChild(this.clearButton);
    headerTopRow.append(brand, this.messagesToolsRow);
    this.header.append(headerTopRow, this.contextCard);

    this.sendButton = this.createPrimaryIconButton({
      icon: 'arrow-up',
      title: this.i18n.t('aiChat.sendPrompt'),
      ariaLabel: this.i18n.t('aiChat.sendPrompt'),
      onClick: () => {
        void this.submitCurrentPrompt();
      },
    });

    composerControls.append(this.contextModeControl);
    composerPrimaryActions.append(this.composerHint, this.sendButton);
    composerFooter.append(composerControls, composerPrimaryActions);
    composer.append(
      this.pendingConfirmationBar,
      this.composerInput,
      composerFooter
    );

    this.panel.append(
      this.header,
      this.quickActionsSection,
      this.messagesFrame,
      composer
    );
    this.container.appendChild(this.panel);

    this.render();
  }

  public mount(parent: HTMLElement = document.body): void {
    if (this.mounted) return;
    parent.appendChild(this.container);
    this.mounted = true;
    this.contextModeMenuButton.mount();
    this.messagesViewport.addEventListener(
      'scroll',
      this.messagesViewportScrollHandler
    );
    window.addEventListener(
      WORKSPACE_VIEW_CHANGED_EVENT,
      this.workspaceViewChangedHandler
    );
    window.addEventListener(
      AI_ASSISTANT_CONTEXT_CHANGED_EVENT,
      this.chatContextChangedHandler
    );
    this.disposeRuntimeSubscription = this.runtime.subscribe(
      () => {
        this.render();
      },
      { emitCurrent: true }
    );
    this.unsubscribeController = this.chatController.subscribe(() => {
      this.render();
    });
    this.render();
  }

  public unmount(): void {
    if (!this.mounted) return;
    this.mounted = false;
    this.contextModeMenuButton.unmount();
    window.removeEventListener(
      WORKSPACE_VIEW_CHANGED_EVENT,
      this.workspaceViewChangedHandler
    );
    window.removeEventListener(
      AI_ASSISTANT_CONTEXT_CHANGED_EVENT,
      this.chatContextChangedHandler
    );
    this.messagesViewport.removeEventListener(
      'scroll',
      this.messagesViewportScrollHandler
    );
    this.unsubscribeController?.();
    this.unsubscribeController = null;
    this.disposeRuntimeSubscription?.();
    this.disposeRuntimeSubscription = null;
    if (this.copyFeedbackTimer !== null) {
      window.clearTimeout(this.copyFeedbackTimer);
      this.copyFeedbackTimer = null;
    }
    this.contextModeMenuButton.close();
    this.container.remove();
  }

  public setVisible(visible: boolean): void {
    if (!visible) {
      this.contextModeMenuButton.close();
    }
    this.container.style.display = visible ? 'block' : 'none';
  }

  public setIslandMode(enabled: boolean): void {
    if (!enabled) {
      this.applyFullBleedContainerStyles();
      return;
    }

    this.applyIslandContainerStyles();
  }

  public getWidthPx(): number {
    return this.widthPx;
  }

  public async submitExternalPrompt(prompt: string): Promise<void> {
    this.pinMessagesToBottom();
    await this.submitPrompt(prompt);
  }

  public async submitPreparedSubmission(
    submission: AiAssistantPreparedSubmission
  ): Promise<void> {
    this.pinMessagesToBottom();
    await this.chatController.submitPreparedSubmission(submission);
  }

  private render(): void {
    const state = this.chatController.getState();
    this.renderContext(state.context, state.contextMode);
    this.renderQuickActions(state.quickActions, state.messages);
    this.renderMessages(
      state.messages,
      state.replying,
      state.replyProgress ?? null,
      state.context,
      state.contextEnabled,
      state.currentView,
      state.contextMode
    );
    this.renderPendingConfirmation(state.pendingConfirmation, state.replying);
    this.renderComposer(
      state.currentView,
      state.replying,
      state.replyProgress ?? null,
      state.composerPlaceholder,
      state.contextMode
    );
  }

  private renderPendingConfirmation(
    pendingConfirmation: ReturnType<
      AiAssistantSessionController['getState']
    >['pendingConfirmation'],
    replying: boolean
  ): void {
    this.currentPendingConfirmation = pendingConfirmation;
    if (!pendingConfirmation) {
      this.pendingConfirmationBar.style.display = 'none';
      return;
    }

    this.pendingConfirmationBar.style.display = 'flex';
    this.pendingConfirmationMeta.textContent =
      pendingConfirmation.actionCount > 1
        ? this.i18n.t('aiChat.pendingConfirmation.multiple', {
            count: pendingConfirmation.actionCount,
          })
        : this.i18n.t('aiChat.pendingConfirmation.single');
    this.pendingConfirmationTitle.textContent = pendingConfirmation.actionTitle;
    this.pendingConfirmationButton.textContent =
      pendingConfirmation.actionLabel;
    this.pendingConfirmationButton.title = this.i18n.t(
      'aiChat.confirmPendingActions'
    );
    this.pendingConfirmationButton.setAttribute(
      'aria-label',
      this.i18n.t('aiChat.confirmPendingActions')
    );
    setTextButtonState(this.pendingConfirmationButton, {
      disabled: replying,
    });
  }

  private renderContext(
    context: ReturnType<AiAssistantSessionController['getState']>['context'],
    contextMode: AiAssistantContextMode
  ): void {
    const panelToggleLabel = this.i18n.t('header.toggleAiAssistantPanel');
    this.panelToggleButton.title = panelToggleLabel;
    this.panelToggleButton.setAttribute('aria-label', panelToggleLabel);
    this.contextTitle.textContent = this.i18n.t('aiChat.title');

    if (contextMode === 'none') {
      this.contextCard.style.display = 'none';
      return;
    }

    this.contextCard.style.display = 'flex';

    if (!context) {
      this.setContextMeta(
        this.joinContextMetaParts(
          contextMode === 'selection'
            ? [
                this.i18n.t('aiChat.context.selection'),
                this.i18n.t('aiChat.context.selectItemsToGround'),
              ]
            : contextMode === 'viewport'
              ? [
                  this.i18n.t('aiChat.context.visibleArea'),
                  this.i18n.t('aiChat.context.openCanvasForVisibleArea'),
                ]
              : [
                  this.i18n.t('aiChat.context.canvas'),
                  this.i18n.t('aiChat.context.openCanvasToGround'),
                ]
        )
      );
      return;
    }

    const selection = getAiAssistantSelectedItems(context);
    this.setContextMeta(
      this.formatContextMeta(contextMode, context, selection)
    );
  }

  private setContextMeta(text: string | null): void {
    if (!text) {
      this.contextMeta.textContent = '';
      this.contextMeta.style.display = 'none';
      return;
    }

    this.contextMeta.textContent = text;
    this.contextMeta.style.display = 'block';
  }
  private formatContextMeta(
    contextMode: AiAssistantContextMode,
    context: NonNullable<
      ReturnType<AiAssistantSessionController['getState']>['context']
    >,
    selection: AiAssistantCanvasElement[]
  ): string | null {
    const totalItems = this.getContextItemCount(context);
    const canvasTitle =
      context.canvasTitle || this.i18n.t('aiChat.context.untitledCanvas');

    if (contextMode === 'selection') {
      if (selection.length === 0) {
        return this.joinContextMetaParts([
          canvasTitle,
          this.i18n.t('aiChat.context.selection'),
          this.i18n.t('aiChat.context.selectItemsToGround'),
        ]);
      }
      if (selection.length === 1) {
        return this.joinContextMetaParts([
          canvasTitle,
          this.i18n.t('aiChat.context.selection'),
          this.getKindLabel(selection[0].kind),
          selection[0].title || this.i18n.t('aiChat.context.untitledItem'),
          this.getSelectionChildCountLabel(selection[0]),
        ]);
      }
      return this.joinContextMetaParts([
        canvasTitle,
        this.i18n.t('aiChat.context.selection'),
        this.i18n.t('aiChat.context.selectedCount', {
          count: selection.length,
        }),
        this.formatSelectionKindSummary(selection),
      ]);
    }

    if (contextMode === 'viewport') {
      return this.joinContextMetaParts([
        canvasTitle,
        this.i18n.t('aiChat.context.visibleArea'),
        totalItems === 0
          ? this.i18n.t('aiChat.context.empty')
          : this.formatCountLabel(totalItems, 'item'),
        selection.length === 1
          ? `${this.getKindLabel(selection[0].kind)}: ${
              selection[0].title || this.i18n.t('aiChat.context.untitledItem')
            }`
          : selection.length > 1
            ? this.i18n.t('aiChat.context.selectedCount', {
                count: selection.length,
              })
            : null,
      ]);
    }

    if (totalItems === 0) {
      return this.joinContextMetaParts([
        canvasTitle,
        this.i18n.t('aiChat.context.canvas'),
        this.i18n.t('aiChat.context.empty'),
      ]);
    }

    if (selection.length === 1) {
      return this.joinContextMetaParts([
        canvasTitle,
        this.i18n.t('aiChat.context.canvas'),
        this.i18n.t('aiChat.context.kindSelected', {
          kind: this.getKindLabel(selection[0].kind),
        }),
        selection[0].title || this.i18n.t('aiChat.context.untitledItem'),
      ]);
    }

    if (selection.length > 1) {
      return this.joinContextMetaParts([
        canvasTitle,
        this.i18n.t('aiChat.context.canvas'),
        this.i18n.t('aiChat.context.selectedCount', {
          count: selection.length,
        }),
      ]);
    }

    return this.joinContextMetaParts([
      canvasTitle,
      this.i18n.t('aiChat.context.canvas'),
      this.formatCanvasSummary(context),
    ]);
  }

  private getSelectionChildCountLabel(
    item: AiAssistantCanvasElement
  ): string | null {
    if (typeof item.childCount !== 'number' || item.childCount <= 0) {
      return null;
    }

    if (item.kind === 'story') {
      return this.formatCountLabel(item.childCount, 'task');
    }

    if (item.kind === 'goal') {
      return this.formatCountLabel(item.childCount, 'childItem');
    }

    return null;
  }

  private getContextItemCount(
    context: NonNullable<
      ReturnType<AiAssistantSessionController['getState']>['context']
    >
  ): number {
    const summary = context.summary;
    return summary.goalCount + summary.storyCount + summary.taskCount;
  }

  private formatCountLabel(count: number, label: string): string {
    switch (label) {
      case 'goal':
        return this.i18n.t('aiChat.count.goals', { count });
      case 'story':
        return this.i18n.t('aiChat.count.stories', { count });
      case 'task':
        return this.i18n.t('aiChat.count.tasks', { count });
      case 'childItem':
        return this.i18n.t('aiChat.count.childItems', { count });
      case 'action':
        return this.i18n.t('aiChat.count.actions', { count });
      case 'item':
      default:
        return this.i18n.t('aiChat.count.items', { count });
    }
  }

  private formatCanvasSummary(
    context: NonNullable<
      ReturnType<AiAssistantSessionController['getState']>['context']
    >
  ): string {
    const parts = [
      context.summary.goalCount > 0
        ? this.formatCountLabel(context.summary.goalCount, 'goal')
        : null,
      context.summary.storyCount > 0
        ? this.formatCountLabel(context.summary.storyCount, 'story')
        : null,
      context.summary.taskCount > 0
        ? this.formatCountLabel(context.summary.taskCount, 'task')
        : null,
    ].filter((part): part is string => part !== null);

    return parts.join(' · ');
  }

  private formatSelectionKindSummary(
    selection: AiAssistantCanvasElement[]
  ): string | null {
    const counts = {
      goal: 0,
      story: 0,
      task: 0,
    };
    selection.forEach((item) => {
      counts[item.kind] += 1;
    });

    return [
      counts.goal > 0 ? this.formatCountLabel(counts.goal, 'goal') : null,
      counts.story > 0 ? this.formatCountLabel(counts.story, 'story') : null,
      counts.task > 0 ? this.formatCountLabel(counts.task, 'task') : null,
    ]
      .filter((part): part is string => part !== null)
      .join(' · ');
  }

  private joinContextMetaParts(
    parts: Array<string | null | undefined>
  ): string | null {
    const filtered = parts.filter(
      (part): part is string =>
        typeof part === 'string' && part.trim().length > 0
    );
    return filtered.length > 0 ? filtered.join(' · ') : null;
  }

  private renderQuickActions(
    actions: ReturnType<
      AiAssistantSessionController['getState']
    >['quickActions'],
    messages: AiAssistantMessage[]
  ): void {
    const hasStartedConversation =
      messages.length > 1 ||
      messages.some((message) => message.role === 'user');
    const showQuickActions = !hasStartedConversation && actions.length > 0;
    this.quickActionsSection.style.display = showQuickActions
      ? 'block'
      : 'none';
    this.header.style.borderBottom = showQuickActions
      ? 'none'
      : CHAT_PANEL_SECTION_BORDER;
    this.quickActionsSection.style.borderBottom = showQuickActions
      ? CHAT_PANEL_SECTION_BORDER
      : 'none';
    this.quickActionsRow.replaceChildren();
    actions.forEach((action) => {
      this.quickActionsRow.appendChild(this.createQuickActionButton(action));
    });
  }

  private renderMessages(
    messages: AiAssistantMessage[],
    replying: boolean,
    replyProgress: AiAssistantReplyProgress | null,
    context: ReturnType<AiAssistantSessionController['getState']>['context'],
    contextEnabled: boolean,
    currentView: WorkspaceView,
    contextMode: AiAssistantContextMode
  ): void {
    this.pruneCollapsedActionMessages(messages);
    const shouldAutoScroll =
      this.stickMessagesToBottom || this.messagesList.childElementCount === 0;
    const preservedScrollTop = shouldAutoScroll
      ? null
      : this.messagesViewport.scrollTop;
    const canClear =
      messages.length > 1 ||
      messages.some((message) => message.role === 'user');
    const regeneratableMessageId = this.getRegeneratableMessageId(messages);
    this.messagesToolsRow.style.display = canClear ? 'flex' : 'none';
    this.messagesList.replaceChildren();
    if (messages.length === 0 && !replying) {
      this.messagesList.appendChild(
        this.createEmptyStateCard(currentView, contextMode, context)
      );
    }
    messages.forEach((message, index) => {
      this.messagesList.appendChild(
        this.createMessageBubble(
          message,
          context,
          contextEnabled,
          replying,
          message.id === regeneratableMessageId,
          index === messages.length - 1
        )
      );
    });
    if (replying) {
      this.messagesList.appendChild(this.createTypingBubble(replyProgress));
    }
    if (!shouldAutoScroll) {
      if (preservedScrollTop !== null) {
        this.messagesViewport.scrollTop = preservedScrollTop;
      }
      this.updateScrollToBottomButtonVisibility();
      return;
    }
    window.requestAnimationFrame(() => {
      this.scrollMessagesToBottom();
    });
    this.updateScrollToBottomButtonVisibility();
  }

  private createEmptyStateCard(
    currentView: WorkspaceView,
    contextMode: AiAssistantContextMode,
    context: ReturnType<AiAssistantSessionController['getState']>['context']
  ): HTMLDivElement {
    const wrap = document.createElement('div');
    wrap.style.display = 'flex';
    wrap.style.flexDirection = 'column';
    wrap.style.alignItems = 'flex-start';
    wrap.style.gap = '6px';

    const meta = document.createElement('div');
    meta.style.display = 'flex';
    meta.style.alignItems = 'center';
    meta.style.gap = '7px';
    meta.style.padding = '0 4px';
    meta.style.fontSize = CHAT_FONT_SIZE_LABEL;
    meta.style.fontWeight = '600';
    meta.style.letterSpacing = '0.03em';
    meta.style.color = CHAT_TEXT_SUBTLE;

    const roleLabel = document.createElement('span');
    roleLabel.textContent = this.i18n.t('aiChat.message.system');
    roleLabel.style.fontWeight = '700';
    roleLabel.style.color = CHAT_TEXT_MUTED;

    const stateLabel = document.createElement('span');
    stateLabel.textContent = this.i18n.t('aiChat.empty.startHere');
    stateLabel.style.fontWeight = '500';
    stateLabel.style.color = CHAT_TEXT_SUBTLE;

    meta.append(roleLabel, stateLabel);

    const bubble = this.createSubtleSurface(20);
    bubble.style.maxWidth = '94%';
    bubble.style.padding = '14px';
    bubble.style.display = 'flex';
    bubble.style.flexDirection = 'column';
    bubble.style.gap = '10px';

    const title = document.createElement('p');
    title.style.margin = '0';
    title.style.fontSize = '13px';
    title.style.fontWeight = '600';
    title.style.lineHeight = '1.4';
    title.style.color = CHAT_TEXT_PRIMARY;

    const description = document.createElement('p');
    description.style.margin = '0';
    description.style.fontSize = CHAT_FONT_SIZE_BODY;
    description.style.lineHeight = '1.6';
    description.style.color = CHAT_TEXT_SECONDARY;

    const examplesLabel = document.createElement('p');
    examplesLabel.textContent = this.i18n.t('aiChat.empty.try');
    examplesLabel.style.margin = '2px 0 0';
    examplesLabel.style.fontSize = CHAT_FONT_SIZE_LABEL;
    examplesLabel.style.fontWeight = '700';
    examplesLabel.style.letterSpacing = '0.08em';
    examplesLabel.style.textTransform = 'uppercase';
    examplesLabel.style.color = CHAT_TEXT_SUBTLE;

    const examples = document.createElement('div');
    examples.style.display = 'flex';
    examples.style.flexWrap = 'wrap';
    examples.style.gap = '6px';

    const exampleLines = this.getEmptyStateExamples(
      currentView,
      contextMode,
      context
    );
    exampleLines.forEach((line) => {
      const item = this.createSuggestionButton({
        text: line,
        title: this.i18n.t('aiChat.empty.insertIntoMessage'),
        onClick: () => {
          this.insertComposerDraft(line);
        },
      });
      item.style.margin = '0';
      item.style.maxWidth = '100%';
      item.style.textAlign = 'left';
      examples.appendChild(item);
    });

    const copy = this.getEmptyStateCopy(currentView, contextMode);
    title.textContent = copy.title;
    description.textContent = copy.description;

    bubble.append(title, description, examplesLabel, examples);
    wrap.append(meta, bubble);
    return wrap;
  }

  private getEmptyStateCopy(
    currentView: WorkspaceView,
    contextMode: AiAssistantContextMode
  ): {
    title: string;
    description: string;
  } {
    if (currentView !== 'canvas') {
      return {
        title: this.i18n.t('aiChat.empty.offCanvas.title'),
        description: this.i18n.t('aiChat.empty.offCanvas.description'),
      };
    }

    switch (contextMode) {
      case 'none':
        return {
          title: this.i18n.t('aiChat.empty.noContext.title'),
          description: this.i18n.t('aiChat.empty.noContext.description'),
        };
      case 'selection':
        return {
          title: this.i18n.t('aiChat.empty.selection.title'),
          description: this.i18n.t('aiChat.empty.selection.description'),
        };
      case 'viewport':
        return {
          title: this.i18n.t('aiChat.empty.viewport.title'),
          description: this.i18n.t('aiChat.empty.viewport.description'),
        };
      case 'canvas':
      default:
        return {
          title: this.i18n.t('aiChat.empty.canvas.title'),
          description: this.i18n.t('aiChat.empty.canvas.description'),
        };
    }
  }

  private getEmptyStateExamples(
    currentView: WorkspaceView,
    contextMode: AiAssistantContextMode,
    context: ReturnType<AiAssistantSessionController['getState']>['context']
  ): string[] {
    if (currentView !== 'canvas') {
      return [
        this.i18n.t('aiChat.emptyExample.offCanvas.review'),
        this.i18n.t('aiChat.emptyExample.offCanvas.nextSteps'),
      ];
    }

    switch (contextMode) {
      case 'none':
        return [
          this.i18n.t('aiChat.emptyExample.noContext.goal'),
          this.i18n.t('aiChat.emptyExample.noContext.task'),
        ];
      case 'selection':
        if (!context || context.selectionIds.length === 0) {
          return [
            this.i18n.t('aiChat.emptyExample.selection.missing'),
            this.i18n.t('aiChat.emptyExample.selection.breakStory'),
          ];
        }
        return [
          this.i18n.t('aiChat.emptyExample.selection.review'),
          this.i18n.t('aiChat.emptyExample.selection.breakThisStory'),
        ];
      case 'viewport':
        return [
          this.i18n.t('aiChat.emptyExample.viewport.summarize'),
          this.i18n.t('aiChat.emptyExample.viewport.dependencies'),
        ];
      case 'canvas':
      default:
        return [
          this.i18n.t('aiChat.emptyExample.canvas.review'),
          this.i18n.t('aiChat.emptyExample.canvas.dependencies'),
        ];
    }
  }

  private insertComposerDraft(text: string): void {
    this.composerInput.value = text;
    this.composerInput.focus();
    const end = this.composerInput.value.length;
    this.composerInput.setSelectionRange(end, end);
  }

  private renderComposer(
    currentView: WorkspaceView,
    replying: boolean,
    replyProgress: AiAssistantReplyProgress | null,
    placeholder: string,
    contextMode: AiAssistantContextMode
  ): void {
    const noContext =
      placeholder === this.i18n.t('aiChat.placeholder.unavailableInView');
    this.composerInput.placeholder = placeholder;
    this.composerInput.disabled = replying;
    this.composerInput.style.opacity = replying ? '0.8' : '1';
    this.composerInput.style.cursor = replying ? 'default' : 'text';
    this.composerInput.style.borderColor = replying
      ? 'color-mix(in srgb, var(--border-strong) 24%, transparent)'
      : '';
    this.composerInput.style.background = replying
      ? 'color-mix(in srgb, var(--surface-hover) 96%, transparent)'
      : '';
    this.updateContextModeButton(contextMode, replying);
    this.contextModeControl.style.opacity = replying ? '0.55' : '1';
    this.clearButton.disabled = replying;
    this.clearButton.title = this.i18n.t('aiChat.clearChat');
    this.clearButton.setAttribute(
      'aria-label',
      this.i18n.t('aiChat.clearChat')
    );
    this.clearButton.style.opacity = replying ? '0.55' : '1';
    this.clearButton.style.cursor = replying ? 'default' : 'pointer';
    this.composerHint.title = this.i18n.t('aiChat.composerHint');
    this.composerHint.setAttribute(
      'aria-label',
      this.i18n.t('aiChat.composerHint')
    );
    this.sendButton.disabled = replying;
    this.sendButton.title = replying
      ? this.getReplyButtonLabel(replyProgress)
      : this.i18n.t('aiChat.sendPrompt');
    this.sendButton.setAttribute(
      'aria-label',
      replying
        ? this.getReplyButtonLabel(replyProgress)
        : this.i18n.t('aiChat.sendPrompt')
    );
    setIconButtonLoading(this.sendButton, replying, {
      size: 14,
      strokeWidth: 2,
    });
    this.sendButton.style.opacity = replying ? '0.7' : '1';
    this.sendButton.style.cursor = replying ? 'default' : 'pointer';
    if (!noContext || currentView === 'canvas') {
      return;
    }
    this.composerInput.style.background =
      'color-mix(in srgb, var(--surface-hover) 96%, transparent)';
  }

  private updateContextModeButton(
    contextMode: AiAssistantContextMode,
    replying: boolean
  ): void {
    const label = this.getContextModeOptionLabel(contextMode);
    this.contextModeMenuButton.setLabel(label);
    this.contextModeMenuButton.setTitle(
      this.i18n.t('aiChat.context.buttonTitle', { label })
    );
    this.contextModeMenuButton.setAriaLabel(
      this.i18n.t('aiChat.context.buttonAria', { label })
    );
    this.contextModeMenuButton.setDisabled(replying);
    this.contextModeMenuButton.setItems(
      getAiAssistantContextModeOptions(this.i18n).map((option) => ({
        id: option.value,
        label: option.label,
        active: option.value === contextMode,
        disabled: replying,
        onSelect: () => {
          if (replying) return;
          this.chatController.setContextMode(option.value);
        },
      }))
    );
  }

  private getContextModeOptionLabel(
    contextMode: AiAssistantContextMode
  ): string {
    return getAiAssistantContextModeLabel(contextMode, this.i18n);
  }

  private createQuickActionButton(action: {
    label: string;
    prompt: string;
    submission?: AiAssistantPreparedSubmission;
  }): HTMLButtonElement {
    return this.createQuietPillButton({
      text: action.label,
      title: action.label,
      ariaLabel: action.label,
      onClick: () => {
        this.pinMessagesToBottom();
        if (action.submission) {
          void this.submitPreparedSubmission(action.submission);
          return;
        }
        void this.submitPrompt(action.prompt);
      },
    });
  }

  private createMessageBubble(
    message: AiAssistantMessage,
    context: ReturnType<AiAssistantSessionController['getState']>['context'],
    contextEnabled: boolean,
    replying: boolean,
    canRegenerate: boolean,
    isLastMessage: boolean
  ): HTMLDivElement {
    const isCommandMessage = message.kind === 'command';
    const isSystemMessage =
      !isCommandMessage &&
      (message.kind === 'system' || message.role === 'system');
    const isUserMessage = message.role === 'user';
    const isAssistantMessage = message.role === 'assistant';
    const canCopyMessage = message.content.trim().length > 0;
    const wrap = document.createElement('div');
    wrap.style.display = 'flex';
    wrap.style.flexDirection = 'column';
    wrap.style.alignItems = isUserMessage ? 'flex-end' : 'flex-start';
    wrap.style.gap = '6px';
    if (!isLastMessage) {
      wrap.classList.add('group');
    }

    const meta = document.createElement('div');
    meta.style.display = 'flex';
    meta.style.alignItems = 'center';
    meta.style.gap = '7px';
    meta.style.padding = '0 4px';
    meta.style.fontSize = CHAT_FONT_SIZE_LABEL;
    meta.style.fontWeight = '600';
    meta.style.letterSpacing = '0.03em';
    meta.style.color = CHAT_TEXT_SUBTLE;

    const roleIconName: IconName | null = isCommandMessage
      ? 'bolt'
      : isSystemMessage
        ? 'shield-exclamation'
        : null;

    const roleColor = isUserMessage ? CHAT_TEXT_SECONDARY : CHAT_TEXT_MUTED;

    const roleLabel = document.createElement('span');
    roleLabel.textContent = isUserMessage
      ? this.i18n.t('aiChat.message.you')
      : isCommandMessage
        ? this.i18n.t('aiChat.message.action')
        : isSystemMessage
          ? this.i18n.t('aiChat.message.system')
          : this.i18n.t('aiChat.message.assistant');
    roleLabel.style.fontWeight = '700';
    roleLabel.style.color = roleColor;

    const timeLabel = document.createElement('span');
    timeLabel.textContent = this.formatMessageTime(message.createdAt);
    timeLabel.style.fontWeight = '500';
    timeLabel.style.color = CHAT_TEXT_SUBTLE;

    meta.append(roleLabel, timeLabel);

    const hasContent = message.content.trim().length > 0 || isUserMessage;
    wrap.append(meta);
    if (hasContent) {
      const bubble = document.createElement('div');
      bubble.style.maxWidth = isUserMessage ? '82%' : '94%';
      bubble.style.padding = '12px 14px';
      bubble.style.borderRadius = isUserMessage
        ? '20px 20px 8px 20px'
        : '20px 20px 20px 10px';
      bubble.style.fontSize = CHAT_FONT_SIZE_BODY;
      bubble.style.lineHeight = '1.6';
      bubble.style.color = isUserMessage
        ? CHAT_TEXT_PRIMARY
        : isCommandMessage
          ? CHAT_TEXT_BODY
          : isSystemMessage
            ? CHAT_TEXT_BODY
            : CHAT_TEXT_PRIMARY;
      bubble.style.background = isUserMessage
        ? 'color-mix(in srgb, var(--surface-muted) 96%, transparent)'
        : 'color-mix(in srgb, var(--surface-hover) 82%, transparent)';
      const messageContent = this.createMessageContent(message);
      if (roleIconName) {
        const contentRow = document.createElement('div');
        contentRow.style.display = 'flex';
        contentRow.style.alignItems = 'flex-start';
        contentRow.style.gap = '8px';
        contentRow.style.width = '100%';

        const roleIcon = createIcon(roleIconName, {
          size: 14,
          strokeWidth: 1.9,
        });
        roleIcon.setAttribute('aria-hidden', 'true');
        roleIcon.setAttribute('focusable', 'false');
        roleIcon.style.color = CHAT_TEXT_SUBTLE;
        roleIcon.style.flex = '0 0 auto';
        roleIcon.style.marginTop = '1px';

        const contentWrap = document.createElement('div');
        contentWrap.style.minWidth = '0';
        contentWrap.style.flex = '1';
        contentWrap.appendChild(messageContent);

        contentRow.append(roleIcon, contentWrap);
        bubble.appendChild(contentRow);
      } else {
        bubble.appendChild(messageContent);
      }
      wrap.appendChild(bubble);
    }

    if (isAssistantMessage && message.reviewFindings) {
      wrap.appendChild(this.createReviewFindingsCard(message.reviewFindings));
    }

    if (isAssistantMessage && Array.isArray(message.actions)) {
      const shouldCollapseActions = this.isLongCreationMessage(message);
      const actionsCollapsed = shouldCollapseActions
        ? this.getActionMessageCollapsedState(message)
        : false;

      if (shouldCollapseActions) {
        wrap.appendChild(
          this.createActionMessageToggle(message, actionsCollapsed)
        );
      }

      if (!actionsCollapsed) {
        const actionsList = this.createActionCards(
          message,
          message.actions,
          context,
          contextEnabled
        );
        if (actionsList) {
          wrap.appendChild(actionsList);
        }
      }
    }

    if (
      !isSystemMessage &&
      !isCommandMessage &&
      (isAssistantMessage || isUserMessage) &&
      (canCopyMessage || canRegenerate)
    ) {
      const actions = document.createElement('div');
      actions.style.display = 'flex';
      actions.style.alignItems = 'center';
      actions.style.justifyContent = 'flex-start';
      actions.style.gap = '6px';
      actions.style.padding = '0 4px';
      if (!isLastMessage) {
        actions.classList.add(
          'opacity-0',
          'pointer-events-none',
          'transition-opacity',
          'duration-150',
          'group-hover:opacity-100',
          'group-hover:pointer-events-auto',
          'group-focus-within:opacity-100',
          'group-focus-within:pointer-events-auto'
        );
      }

      if (canRegenerate) {
        const regenerateButton = this.createQuietIconButton({
          icon: 'arrow-path',
          size: 'sm',
          title: replying
            ? this.i18n.t('aiChat.regenerate.inProgress')
            : this.i18n.t('aiChat.regenerate.action'),
          ariaLabel: this.i18n.t('aiChat.regenerate.action'),
          surface: 'plain',
          className: '!h-6 !w-6 !text-muted-foreground',
          onClick: () => {
            this.pinMessagesToBottom();
            void this.chatController.regenerateMessage(message.id);
          },
        });
        regenerateButton.style.opacity = replying ? '0.55' : '1';
        regenerateButton.disabled = replying;
        actions.appendChild(regenerateButton);
      }

      if (canCopyMessage) {
        actions.appendChild(this.createCopyMessageButton(message));
      }
      wrap.appendChild(actions);
    }

    return wrap;
  }

  private pruneCollapsedActionMessages(messages: AiAssistantMessage[]): void {
    const liveMessageIds = new Set(messages.map((message) => message.id));
    Array.from(this.collapsedActionMessages.keys()).forEach((messageId) => {
      if (!liveMessageIds.has(messageId)) {
        this.collapsedActionMessages.delete(messageId);
      }
    });
  }

  private isCreateActionKind(kind: AiAssistantAction['kind']): boolean {
    return (
      kind === 'create_task' ||
      kind === 'create_story' ||
      kind === 'create_goal' ||
      kind === 'create_goals' ||
      kind === 'create_goal_blueprint'
    );
  }

  private isLongCreationMessage(message: AiAssistantMessage): boolean {
    if (message.role !== 'assistant' || !Array.isArray(message.actions)) {
      return false;
    }

    if (
      message.actions.length === 0 ||
      !message.actions.every((action) => this.isCreateActionKind(action.kind))
    ) {
      return false;
    }

    return (
      message.actions.length > 1 ||
      message.actions.some(
        (action) =>
          action.kind === 'create_goals' ||
          action.kind === 'create_goal_blueprint'
      )
    );
  }

  private areMessageActionsResolved(actions: AiAssistantAction[]): boolean {
    return (
      actions.length > 0 &&
      actions.every(
        (action) => action.status === 'applied' || action.status === 'failed'
      )
    );
  }

  private getActionMessageCollapsedState(message: AiAssistantMessage): boolean {
    const explicitState = this.collapsedActionMessages.get(message.id);
    if (typeof explicitState === 'boolean') {
      return explicitState;
    }

    return (
      this.isLongCreationMessage(message) &&
      this.areMessageActionsResolved(message.actions ?? [])
    );
  }

  private setActionMessageCollapsed(
    messageId: string,
    collapsed: boolean
  ): void {
    this.collapsedActionMessages.set(messageId, collapsed);
    this.render();
  }

  private getCreationMessageSummary(actions: AiAssistantAction[]): {
    title: string;
    detail: string | null;
  } {
    const firstAction = actions[0];
    if (!firstAction) {
      return {
        title: this.i18n.t('aiChat.creation.actions'),
        detail: null,
      };
    }

    if (actions.length === 1) {
      if (firstAction.kind === 'create_goals') {
        return {
          title: this.formatCountLabel(firstAction.items.length, 'goal'),
          detail: firstAction.title || firstAction.groupSummary || null,
        };
      }

      if (firstAction.kind === 'create_goal_blueprint') {
        return {
          title: this.i18n.t('aiChat.creation.planWithGoals', {
            count: firstAction.goals.length,
          }),
          detail: firstAction.title || firstAction.summary || null,
        };
      }

      if (firstAction.kind === 'create_task') {
        return {
          title: firstAction.title,
          detail: this.i18n.t('aiChat.creation.taskProposal'),
        };
      }

      if (firstAction.kind === 'create_story') {
        return {
          title: firstAction.title,
          detail: this.i18n.t('aiChat.creation.storyProposal'),
        };
      }

      if (firstAction.kind === 'create_goal') {
        return {
          title: firstAction.title,
          detail: this.i18n.t('aiChat.creation.goalProposal'),
        };
      }
    }

    const firstKind = firstAction.kind;
    const allSameKind = actions.every((action) => action.kind === firstKind);
    if (allSameKind && firstKind === 'create_task') {
      return {
        title: this.formatCountLabel(actions.length, 'task'),
        detail: firstAction.title || null,
      };
    }
    if (allSameKind && firstKind === 'create_story') {
      return {
        title: this.formatCountLabel(actions.length, 'story'),
        detail: firstAction.title || null,
      };
    }
    if (allSameKind && firstKind === 'create_goal') {
      return {
        title: this.formatCountLabel(actions.length, 'goal'),
        detail: firstAction.title || null,
      };
    }

    return {
      title: this.formatCountLabel(actions.length, 'action'),
      detail: firstAction.title || null,
    };
  }

  private createActionMessageToggle(
    message: AiAssistantMessage,
    collapsed: boolean
  ): HTMLDivElement {
    const actions = message.actions ?? [];
    const summary = this.getCreationMessageSummary(actions);
    const isResolved = this.areMessageActionsResolved(actions);
    const wrap = document.createElement('div');
    wrap.style.display = 'flex';
    wrap.style.alignItems = 'center';
    wrap.style.justifyContent = 'flex-start';
    wrap.style.width = '100%';
    wrap.style.maxWidth = '94%';
    setAiActionComponentName(wrap, 'message-actions-toggle-wrap');

    const button = createTextButton({
      tone: 'text',
      size: 'xs',
      title: collapsed
        ? this.i18n.t('aiChat.actionToggle.show')
        : this.i18n.t('aiChat.actionToggle.hide'),
      ariaLabel: collapsed
        ? this.i18n.t('aiChat.actionToggle.show')
        : this.i18n.t('aiChat.actionToggle.hide'),
      className:
        '!h-auto !w-full !justify-start !items-start !rounded-lg !px-1 !py-2 !text-left !shadow-none',
      onClick: () => {
        this.setActionMessageCollapsed(message.id, !collapsed);
      },
    });
    button.classList.remove('truncate');
    button.style.whiteSpace = 'normal';
    setAiActionComponentName(button, 'message-actions-toggle');
    button.dataset.aiActionCollapsed = collapsed ? 'true' : 'false';
    button.setAttribute('aria-expanded', collapsed ? 'false' : 'true');

    const left = document.createElement('div');
    left.style.display = 'flex';
    left.style.alignItems = 'flex-start';
    left.style.gap = '8px';
    left.style.minWidth = '0';
    left.style.flex = '1';

    const chevron = createIcon(collapsed ? 'chevron-right' : 'chevron-down', {
      size: 13,
      strokeWidth: 2.1,
    });
    chevron.setAttribute('aria-hidden', 'true');
    chevron.style.color = CHAT_TEXT_SUBTLE;
    chevron.style.flex = '0 0 auto';
    chevron.style.marginTop = '1px';

    const textWrap = document.createElement('div');
    textWrap.style.display = 'flex';
    textWrap.style.flexDirection = 'column';
    textWrap.style.gap = '2px';
    textWrap.style.minWidth = '0';
    textWrap.style.flex = '1';

    const title = document.createElement('div');
    title.textContent = summary.title;
    title.style.fontSize = CHAT_FONT_SIZE_META;
    title.style.fontWeight = '600';
    title.style.lineHeight = '1.4';
    title.style.color = CHAT_TEXT_BODY;
    title.style.whiteSpace = 'nowrap';
    title.style.overflow = 'hidden';
    title.style.textOverflow = 'ellipsis';

    const detailText = [
      isResolved ? this.i18n.t('aiChat.actionToggle.resolved') : null,
      summary.detail,
    ]
      .filter((value): value is string => Boolean(value))
      .join(' · ');
    textWrap.appendChild(title);
    if (detailText) {
      const detail = document.createElement('div');
      detail.textContent = detailText;
      detail.style.fontSize = CHAT_FONT_SIZE_LABEL;
      detail.style.fontWeight = '500';
      detail.style.lineHeight = '1.4';
      detail.style.color = CHAT_TEXT_SUBTLE;
      detail.style.whiteSpace = 'nowrap';
      detail.style.overflow = 'hidden';
      detail.style.textOverflow = 'ellipsis';
      textWrap.appendChild(detail);
    }
    left.append(chevron, textWrap);

    button.appendChild(left);
    wrap.appendChild(button);
    return wrap;
  }

  private createTypingBubble(
    replyProgress: AiAssistantReplyProgress | null
  ): HTMLDivElement {
    const wrap = document.createElement('div');
    wrap.style.display = 'flex';
    wrap.style.flexDirection = 'column';
    wrap.style.alignItems = 'flex-start';
    wrap.style.gap = '6px';

    const meta = document.createElement('div');
    meta.style.display = 'flex';
    meta.style.alignItems = 'center';
    meta.style.gap = '7px';
    meta.style.padding = '0 4px';
    meta.style.fontSize = CHAT_FONT_SIZE_LABEL;
    meta.style.fontWeight = '600';
    meta.style.letterSpacing = '0.03em';
    meta.style.color = CHAT_TEXT_SUBTLE;

    const roleLabel = document.createElement('span');
    roleLabel.textContent = this.i18n.t('aiChat.message.assistant');
    roleLabel.style.fontWeight = '700';
    roleLabel.style.color = CHAT_TEXT_MUTED;
    const stateLabel = document.createElement('span');
    stateLabel.textContent = this.getReplyProgressLabel(replyProgress);
    stateLabel.style.fontWeight = '500';
    stateLabel.style.color = CHAT_TEXT_SUBTLE;
    meta.append(roleLabel, stateLabel);

    const bubble = document.createElement('div');
    bubble.style.maxWidth = '94%';
    bubble.style.padding = '12px 14px';
    bubble.style.borderRadius = '20px 20px 20px 10px';
    bubble.style.fontSize = CHAT_FONT_SIZE_BODY;
    bubble.style.lineHeight = '1.6';
    bubble.style.color = CHAT_TEXT_MUTED;
    bubble.style.background =
      'color-mix(in srgb, var(--surface-hover) 90%, transparent)';
    bubble.style.display = 'inline-flex';
    bubble.style.flexDirection = 'column';
    bubble.style.alignItems = 'flex-start';
    bubble.style.gap = '8px';

    const detail = document.createElement('p');
    detail.textContent = this.getReplyProgressDetail(replyProgress);
    detail.style.margin = '0';
    detail.style.fontSize = CHAT_FONT_SIZE_BODY;
    detail.style.lineHeight = '1.6';
    detail.style.color = CHAT_TEXT_SECONDARY;
    detail.style.whiteSpace = 'pre-wrap';
    detail.style.wordBreak = 'break-word';

    const footer = document.createElement('div');
    footer.style.display = 'inline-flex';
    footer.style.alignItems = 'center';
    footer.style.gap = '8px';

    const dots = document.createElement('div');
    dots.style.display = 'inline-flex';
    dots.style.alignItems = 'center';
    dots.style.gap = '6px';

    for (let index = 0; index < 3; index += 1) {
      const dot = document.createElement('span');
      dot.style.width = '5px';
      dot.style.height = '5px';
      dot.style.borderRadius = '999px';
      dot.style.background = CHAT_TEXT_MUTED;
      dot.style.opacity = ['0.35', '0.6', '0.9'][index] ?? '0.6';
      dots.appendChild(dot);
    }

    footer.appendChild(dots);

    if (
      typeof replyProgress?.currentStep === 'number' &&
      typeof replyProgress.totalSteps === 'number'
    ) {
      const step = document.createElement('span');
      step.textContent = `${replyProgress.currentStep}/${replyProgress.totalSteps}`;
      step.style.fontSize = CHAT_FONT_SIZE_LABEL;
      step.style.fontWeight = '700';
      step.style.lineHeight = '1';
      step.style.letterSpacing = '0.04em';
      step.style.color = CHAT_TEXT_SUBTLE;
      footer.appendChild(step);
    }

    bubble.append(detail, footer);
    wrap.append(meta, bubble);
    return wrap;
  }

  private async submitCurrentPrompt(): Promise<void> {
    await this.submitPrompt(this.composerInput.value);
  }

  private async submitPrompt(prompt: string): Promise<void> {
    const trimmed = prompt.trim();
    if (trimmed.length === 0) return;
    if (this.currentPendingConfirmation && this.isConfirmPrompt(trimmed)) {
      this.composerInput.value = '';
      this.pinMessagesToBottom();
      await this.confirmPendingSuggestion();
      return;
    }
    this.composerInput.value = '';
    this.pinMessagesToBottom();
    await this.chatController.submitPrompt(trimmed);
  }

  private async confirmPendingSuggestion(): Promise<void> {
    const pendingConfirmation = this.currentPendingConfirmation;
    if (!pendingConfirmation) {
      return;
    }

    this.pinMessagesToBottom();
    await this.chatController.executeMessageActions(
      pendingConfirmation.messageId,
      pendingConfirmation.actionIds,
      this.executeAction
    );
  }

  private pinMessagesToBottom(): void {
    this.stickMessagesToBottom = true;
    this.updateScrollToBottomButtonVisibility();
  }

  private scrollMessagesToBottom(behavior: ScrollBehavior = 'auto'): void {
    const top = this.messagesViewport.scrollHeight;
    if (
      behavior === 'smooth' &&
      typeof this.messagesViewport.scrollTo === 'function'
    ) {
      this.messagesViewport.scrollTo({ top, behavior });
    } else {
      this.messagesViewport.scrollTop = top;
    }
    this.stickMessagesToBottom = true;
    this.updateScrollToBottomButtonVisibility();
  }

  private isMessagesViewportNearBottom(): boolean {
    const distanceFromBottom =
      this.messagesViewport.scrollHeight -
      this.messagesViewport.scrollTop -
      this.messagesViewport.clientHeight;
    return distanceFromBottom <= CHAT_AUTO_SCROLL_THRESHOLD_PX;
  }

  private updateScrollToBottomButtonVisibility(): void {
    const shouldShow =
      !this.stickMessagesToBottom && this.messagesList.childElementCount > 0;
    this.scrollToBottomButton.style.display = shouldShow
      ? 'inline-flex'
      : 'none';
    this.scrollToBottomButton.title = this.i18n.t('aiChat.scrollToLatest');
    this.scrollToBottomButton.setAttribute(
      'aria-label',
      this.i18n.t('aiChat.scrollToLatest')
    );
    this.scrollToBottomButton.style.opacity = shouldShow ? '1' : '0';
    this.scrollToBottomButton.style.transform = shouldShow
      ? 'translate(-50%, 0)'
      : 'translate(-50%, 6px)';
  }

  private isConfirmPrompt(prompt: string): boolean {
    const normalized = prompt.trim().toLocaleLowerCase().replace(/[!.]/g, '');
    return (
      normalized === 'confirm' ||
      normalized === 'confirmed' ||
      normalized === 'yes' ||
      normalized === 'ok' ||
      normalized === 'okay' ||
      normalized === 'apply' ||
      normalized === 'підтверджую' ||
      normalized === 'підтвердити' ||
      normalized === 'так' ||
      normalized === 'ок'
    );
  }

  private getRegeneratableMessageId(
    messages: AiAssistantMessage[]
  ): string | null {
    const lastMessage = messages[messages.length - 1];
    const previousMessage = messages[messages.length - 2];
    if (
      !lastMessage ||
      !previousMessage ||
      lastMessage.role !== 'assistant' ||
      (previousMessage.role !== 'user' && previousMessage.kind !== 'command')
    ) {
      return null;
    }
    return lastMessage.id;
  }

  private createActionCards(
    message: AiAssistantMessage,
    actions: AiAssistantAction[],
    context: ReturnType<AiAssistantSessionController['getState']>['context'],
    contextEnabled: boolean
  ): HTMLDivElement | null {
    if (actions.length === 0) return null;
    const list = document.createElement('div');
    list.style.display = 'flex';
    list.style.flexDirection = 'column';
    list.style.gap = '9px';
    list.style.width = '100%';
    list.style.maxWidth = '94%';
    setAiActionComponentName(list, 'action-cards');

    groupAiAssistantActionsForRender(actions).forEach((entry) => {
      if (entry.groupId) {
        list.appendChild(
          this.createGroupedActionCard(
            message.id,
            entry.actions,
            context,
            contextEnabled
          )
        );
        return;
      }

      entry.actions.forEach((action) => {
        list.appendChild(
          this.createActionCard(message.id, action, context, contextEnabled)
        );
      });
    });

    return list;
  }

  private createGroupedActionCard(
    messageId: string,
    actions: AiAssistantAction[],
    context: ReturnType<AiAssistantSessionController['getState']>['context'],
    contextEnabled: boolean
  ): HTMLDivElement {
    const groupModel = buildAiAssistantGroupedActionCardModel(
      actions,
      context,
      contextEnabled,
      this.i18n
    );
    const card = createActionCardSurface({
      kind: 'group',
      gap: '9px',
      padding: AI_ASSISTANT_ACTION_TOKENS.surface.groupCardPadding,
    });
    card.dataset.aiActionComponent = 'grouped-action-card';

    const header = document.createElement('div');
    header.style.display = 'flex';
    header.style.flexDirection = 'column';
    header.style.gap = '4px';
    setAiActionComponentName(header, 'grouped-action-card-header');

    const label = createActionEyebrow(groupModel.header.eyebrow);
    header.appendChild(label);

    if (groupModel.header.summary) {
      header.appendChild(
        this.createActionSummaryParagraph(groupModel.header.summary)
      );
    }

    const rows = document.createElement('div');
    rows.style.display = 'flex';
    rows.style.flexDirection = 'column';
    rows.style.gap = '7px';
    setAiActionComponentName(rows, 'grouped-action-card-rows');

    groupModel.entries.forEach((entryModel) => {
      const row = this.createActionEntry(messageId, entryModel, {
        grouped: true,
      });
      rows.appendChild(row);
    });

    const groupFooter = this.createActionGroupFooter(messageId, groupModel);
    card.append(header, rows);
    if (groupFooter) {
      card.appendChild(groupFooter);
    }
    return card;
  }

  private createActionCard(
    messageId: string,
    action: AiAssistantAction,
    context: ReturnType<AiAssistantSessionController['getState']>['context'],
    contextEnabled: boolean
  ): HTMLDivElement {
    const entryModel = buildAiAssistantActionEntryModel(
      action,
      context,
      contextEnabled,
      this.i18n
    );
    const card = createActionCardSurface({
      kind: 'single',
      status: entryModel.status,
      gap: '0',
    });
    card.dataset.aiActionComponent = 'action-card';
    card.dataset.aiActionFamily = entryModel.card.family;

    card.appendChild(this.createActionEntry(messageId, entryModel));
    return card;
  }

  private createActionEntry(
    messageId: string,
    entryModel: AiAssistantActionEntryModel,
    options: {
      grouped?: boolean;
    } = {}
  ): HTMLDivElement {
    const entry = document.createElement('div');
    entry.style.display = 'flex';
    entry.style.flexDirection = 'column';
    entry.style.alignItems = 'stretch';
    entry.style.gap = '8px';
    setAiActionComponentName(entry, 'action-entry');
    entry.dataset.aiActionFamily = entryModel.card.family;
    entry.dataset.aiActionStatus = entryModel.status;
    if (options.grouped) {
      applyGroupedActionEntryStyles(entry, entryModel.status);
    }

    const textWrap = document.createElement('div');
    textWrap.style.display = 'flex';
    textWrap.style.flexDirection = 'column';
    textWrap.style.gap = '4px';
    textWrap.style.minWidth = '0';
    textWrap.style.flex = '1';
    setAiActionComponentName(textWrap, 'action-entry-body');
    textWrap.dataset.aiActionFamily = entryModel.card.family;
    if (entryModel.status === 'applied') {
      textWrap.style.opacity = '0.88';
    } else if (entryModel.status === 'applying') {
      textWrap.style.opacity = '0.94';
    }

    textWrap.appendChild(
      this.createActionHeader(entryModel.card, {
        showLeadingTag: true,
      })
    );

    this.appendActionBodyByFamily(textWrap, entryModel.card);

    entry.append(
      textWrap,
      this.createActionFooter(this.createActionButton(messageId, entryModel))
    );
    return entry;
  }

  private createActionButton(
    messageId: string,
    entryModel: AiAssistantActionEntryModel
  ): HTMLElement {
    if (entryModel.button.disabled) {
      const pill = this.createActionStatusPill(
        entryModel.button.label,
        entryModel.status
      );
      pill.dataset.aiActionStatus = entryModel.status;
      return pill;
    }

    const button = this.createActionCtaButton(entryModel.button, () => {
      this.pinMessagesToBottom();
      void this.chatController.executeMessageAction(
        messageId,
        entryModel.actionId,
        this.executeAction
      );
    });
    setAiActionComponentName(button, 'cta-button');
    button.dataset.aiActionTone = entryModel.button.tone;
    return button;
  }

  private createActionCtaButton(
    buttonModel: AiAssistantActionButtonModel,
    onClick: () => void
  ): HTMLButtonElement {
    const buttonFactory =
      buttonModel.tone === 'quiet'
        ? this.createQuietPillButton.bind(this)
        : this.createPrimaryPillButton.bind(this);
    const button = buttonFactory({
      text: buttonModel.label,
      title: buttonModel.label,
      ariaLabel: buttonModel.label,
      onClick: () => {
        onClick();
      },
    });

    setTextButtonState(button, {
      disabled: buttonModel.disabled,
    });
    button.style.opacity = buttonModel.dimmed ? '0.7' : '1';
    return button;
  }

  private createActionHeader(
    cardModel: Pick<AiAssistantActionCardModel, 'eyebrow' | 'title' | 'chips'>,
    options: {
      showLeadingTag: boolean;
    }
  ): HTMLDivElement {
    const header = document.createElement('div');
    header.style.display = 'flex';
    header.style.flexDirection = 'column';
    header.style.gap = AI_ASSISTANT_ACTION_TOKENS.layout.headerGap;
    setAiActionComponentName(header, 'header');

    const topRow = document.createElement('div');
    topRow.style.display = 'flex';
    topRow.style.alignItems = 'flex-start';
    topRow.style.justifyContent = 'space-between';
    topRow.style.gap = AI_ASSISTANT_ACTION_TOKENS.layout.headerTopRowGap;
    topRow.appendChild(createActionEyebrow(cardModel.eyebrow));

    if (options.showLeadingTag) {
      const leadingTag = cardModel.chips[0];
      if (leadingTag) {
        topRow.appendChild(
          createActionTagElement(leadingTag.text, leadingTag.tone, {
            icon: leadingTag.icon,
            iconColor: leadingTag.iconColor,
            iconOnly: leadingTag.iconOnly,
            title: leadingTag.title,
          })
        );
      }
    }

    const title = document.createElement('p');
    title.textContent = cardModel.title;
    title.style.margin = '0';
    title.style.fontSize = AI_ASSISTANT_ACTION_TOKENS.typography.title.fontSize;
    title.style.fontWeight =
      AI_ASSISTANT_ACTION_TOKENS.typography.title.fontWeight;
    title.style.lineHeight =
      AI_ASSISTANT_ACTION_TOKENS.typography.title.lineHeight;
    title.style.letterSpacing =
      AI_ASSISTANT_ACTION_TOKENS.typography.title.letterSpacing;
    title.style.color = AI_ASSISTANT_ACTION_TOKENS.typography.title.color;

    header.append(topRow, title);
    return header;
  }

  private createActionFooter(button: HTMLElement): HTMLDivElement {
    const footer = document.createElement('div');
    footer.style.display = 'flex';
    footer.style.justifyContent = 'flex-end';
    footer.style.paddingTop =
      AI_ASSISTANT_ACTION_TOKENS.layout.footerPaddingTop;
    footer.appendChild(button);
    return setAiActionComponentName(footer, 'footer');
  }

  private createActionStatusPill(
    text: string,
    status: AiAssistantAction['status']
  ): HTMLSpanElement {
    const pill = document.createElement('span');
    pill.textContent = text;
    pill.style.display = 'inline-flex';
    pill.style.alignItems = 'center';
    pill.style.justifyContent = 'center';
    pill.style.minHeight =
      AI_ASSISTANT_ACTION_TOKENS.layout.statusPillMinHeight;
    pill.style.padding = AI_ASSISTANT_ACTION_TOKENS.layout.statusPillPadding;
    pill.style.borderRadius = '999px';
    pill.style.fontSize =
      AI_ASSISTANT_ACTION_TOKENS.typography.statusPill.fontSize;
    pill.style.fontWeight =
      AI_ASSISTANT_ACTION_TOKENS.typography.statusPill.fontWeight;
    pill.style.letterSpacing =
      AI_ASSISTANT_ACTION_TOKENS.typography.statusPill.letterSpacing;
    pill.style.cursor = 'default';

    switch (status) {
      case 'applying':
        pill.style.background = 'rgba(239, 246, 255, 0.82)';
        pill.style.border = 'none';
        pill.style.color = CHAT_TEXT_SECONDARY;
        break;
      case 'applied':
      default:
        pill.style.background =
          'color-mix(in srgb, var(--surface-muted) 82%, transparent)';
        pill.style.border = 'none';
        pill.style.color = CHAT_TEXT_SECONDARY;
        break;
    }

    return setAiActionComponentName(pill, 'status-pill');
  }

  private createActionTagRow(
    tagModels: AiAssistantActionCardModel['chips'],
    options: {
      skipCount?: number;
    } = {}
  ): HTMLDivElement | null {
    const visibleTags = tagModels.slice(options.skipCount ?? 0);
    if (visibleTags.length === 0) {
      return null;
    }

    const tags = document.createElement('div');
    tags.style.display = 'flex';
    tags.style.flexWrap = 'wrap';
    tags.style.gap = AI_ASSISTANT_ACTION_TOKENS.layout.tagGap;

    visibleTags.forEach((tag) => {
      tags.appendChild(
        createActionTagElement(tag.text, tag.tone, {
          icon: tag.icon,
          iconColor: tag.iconColor,
          iconOnly: tag.iconOnly,
          title: tag.title,
        })
      );
    });

    return setAiActionComponentName(tags, 'tag-row');
  }

  private createActionMetaParagraph(text: string): HTMLParagraphElement {
    return setAiActionComponentName(
      createActionTextParagraphElement(
        text,
        AI_ASSISTANT_ACTION_TOKENS.typography.meta
      ),
      'meta-paragraph'
    );
  }

  private createActionSummaryParagraph(text: string): HTMLParagraphElement {
    return setAiActionComponentName(
      createActionTextParagraphElement(
        text,
        AI_ASSISTANT_ACTION_TOKENS.typography.summary
      ),
      'summary-paragraph'
    );
  }

  private createActionProvenanceText(text: string): HTMLParagraphElement {
    return setAiActionComponentName(
      createActionTextParagraphElement(
        text,
        AI_ASSISTANT_ACTION_TOKENS.typography.provenance
      ),
      'provenance-text'
    );
  }

  private createActionSecondaryTextSection(
    title: string,
    text: string
  ): HTMLDivElement {
    const section = document.createElement('div');
    section.style.display = 'flex';
    section.style.flexDirection = 'column';
    section.style.gap =
      AI_ASSISTANT_ACTION_TOKENS.layout.secondaryTextSectionGap;
    section.style.paddingLeft =
      AI_ASSISTANT_ACTION_TOKENS.layout.secondaryTextPaddingLeft;
    const heading = createActionSectionHeading(title);
    section.append(
      heading,
      createActionTextParagraphElement(
        text,
        AI_ASSISTANT_ACTION_TOKENS.typography.secondaryText
      )
    );
    return setAiActionComponentName(section, 'secondary-text-section');
  }

  private createActionTextList(items: string[]): HTMLDivElement {
    const list = document.createElement('div');
    list.style.display = 'flex';
    list.style.flexDirection = 'column';
    list.style.gap = AI_ASSISTANT_ACTION_TOKENS.layout.textListGap;

    items.forEach((item) => {
      list.appendChild(
        createActionTextParagraphElement(
          item,
          AI_ASSISTANT_ACTION_TOKENS.typography.secondaryText
        )
      );
    });

    return setAiActionComponentName(list, 'text-list');
  }

  private createActionSequenceList(items: string[]): HTMLDivElement {
    const list = document.createElement('div');
    list.style.display = 'flex';
    list.style.flexDirection = 'column';
    list.style.gap = '6px';

    items.forEach((item, index) => {
      const row = document.createElement('div');
      row.style.display = 'flex';
      row.style.alignItems = 'flex-start';
      row.style.gap = '8px';

      const marker = document.createElement('span');
      marker.textContent = `${index + 1}.`;
      marker.style.minWidth = '16px';
      marker.style.fontSize = CHAT_FONT_SIZE_LABEL;
      marker.style.fontWeight = '600';
      marker.style.lineHeight = '1.45';
      marker.style.color = CHAT_TEXT_SUBTLE;

      const text = createActionTextParagraphElement(
        item,
        AI_ASSISTANT_ACTION_TOKENS.typography.secondaryText
      );
      text.style.flex = '1';

      row.append(marker, text);

      list.appendChild(row);
    });

    return setAiActionComponentName(list, 'sequence-list');
  }

  private createBlueprintPlanSummary(
    cardModel: AiAssistantBlueprintCardModel
  ): HTMLParagraphElement {
    const parts = [
      this.i18n.t('aiChat.creation.goalsCount', {
        count: cardModel.goals.length,
      }),
      cardModel.sequence.length > 0
        ? this.i18n.t('aiChat.creation.sequenceLinksCount', {
            count: cardModel.sequence.length,
          })
        : null,
    ].filter((part): part is string => Boolean(part));

    return this.createActionMetaParagraph(parts.join(' · '));
  }

  private createActionHierarchyList(
    items: AiAssistantBlueprintCardModel['goals']
  ): HTMLDivElement {
    const list = document.createElement('div');
    list.style.display = 'flex';
    list.style.flexDirection = 'column';
    list.style.gap = '7px';

    items.forEach((item) => {
      const row = document.createElement('div');
      setAiActionComponentName(row, 'plan-goal-row');
      row.style.display = 'flex';
      row.style.flexDirection = 'column';
      row.style.gap = '4px';
      row.style.minWidth = '0';
      applyGroupedActionEntryStyles(row, 'idle');

      const title = document.createElement('p');
      title.textContent = item.title;
      title.style.margin = '0';
      title.style.fontSize =
        AI_ASSISTANT_ACTION_TOKENS.typography.entityTitle.fontSize;
      title.style.fontWeight = item.depth === 0 ? '650' : '600';
      title.style.lineHeight =
        AI_ASSISTANT_ACTION_TOKENS.typography.entityTitle.lineHeight;
      title.style.color =
        AI_ASSISTANT_ACTION_TOKENS.typography.entityTitle.color;
      row.appendChild(title);

      if (item.meta && item.meta.length > 0) {
        row.appendChild(this.createActionMetaParagraph(item.meta.join(' · ')));
      }

      if (item.description) {
        row.appendChild(
          createActionTextParagraphElement(
            item.description,
            AI_ASSISTANT_ACTION_TOKENS.typography.secondaryText
          )
        );
      }

      list.appendChild(row);
    });

    return setAiActionComponentName(list, 'hierarchy-list');
  }

  private createActionEntityList(
    items: AiAssistantCreateGoalsCardModel['items']
  ): HTMLDivElement {
    const list = document.createElement('div');
    list.style.display = 'flex';
    list.style.flexDirection = 'column';
    list.style.gap = AI_ASSISTANT_ACTION_TOKENS.layout.entityListGap;

    items.forEach((item) => {
      const row = document.createElement('div');
      row.style.display = 'flex';
      row.style.flexDirection = 'column';
      row.style.gap = AI_ASSISTANT_ACTION_TOKENS.layout.entityItemGap;

      row.appendChild(
        createActionTextParagraphElement(item.title, {
          fontSize: AI_ASSISTANT_ACTION_TOKENS.typography.entityTitle.fontSize,
          lineHeight:
            AI_ASSISTANT_ACTION_TOKENS.typography.entityTitle.lineHeight,
          color: AI_ASSISTANT_ACTION_TOKENS.typography.entityTitle.color,
        })
      );

      if (item.meta && item.meta.length > 0) {
        row.appendChild(this.createActionMetaParagraph(item.meta.join(' · ')));
      }

      if (item.description) {
        row.appendChild(
          createActionTextParagraphElement(
            item.description,
            AI_ASSISTANT_ACTION_TOKENS.typography.secondaryText
          )
        );
      }

      list.appendChild(row);
    });

    return setAiActionComponentName(list, 'entity-list');
  }

  private createActionGroupFooter(
    messageId: string,
    groupModel: AiAssistantGroupedActionCardModel
  ): HTMLDivElement | null {
    const footerModel = groupModel.footer;
    if (!footerModel) {
      return null;
    }

    const footer = document.createElement('div');
    footer.style.display = 'flex';
    footer.style.alignItems = 'center';
    footer.style.justifyContent = 'flex-end';
    footer.style.marginTop = '1px';
    footer.style.marginLeft = `-${AI_ASSISTANT_ACTION_TOKENS.surface.groupCardInsetPx}px`;
    footer.style.marginRight = `-${AI_ASSISTANT_ACTION_TOKENS.surface.groupCardInsetPx}px`;
    footer.style.paddingTop = '8px';
    footer.style.paddingLeft = `${AI_ASSISTANT_ACTION_TOKENS.surface.groupCardInsetPx}px`;
    footer.style.paddingRight = `${AI_ASSISTANT_ACTION_TOKENS.surface.groupCardInsetPx}px`;
    footer.style.borderTop = AI_ASSISTANT_ACTION_TOKENS.surface.dividerBorder;
    setAiActionComponentName(footer, 'group-footer');

    const button = this.createActionCtaButton(footerModel.button, () => {
      this.pinMessagesToBottom();
      void this.chatController.executeMessageActions(
        messageId,
        footerModel.actionIds,
        this.executeAction
      );
    });
    setAiActionComponentName(button, 'group-footer-cta');
    button.dataset.aiActionTone = footerModel.button.tone;

    footer.appendChild(button);
    return footer;
  }

  private appendActionBodyByFamily(
    container: HTMLElement,
    cardModel: AiAssistantActionCardModel
  ): void {
    switch (cardModel.family) {
      case 'update':
        this.appendUpdateActionBody(container, cardModel);
        return;
      case 'create-goals':
        this.appendCreateGoalsActionBody(container, cardModel);
        return;
      case 'blueprint':
        this.appendBlueprintActionBody(container, cardModel);
        return;
      case 'relation':
        this.appendRelationActionBody(container, cardModel);
        return;
      case 'atomic-create':
      default:
        this.appendAtomicCreateActionBody(container, cardModel);
    }
  }

  private appendAtomicCreateActionBody(
    container: HTMLElement,
    cardModel: AiAssistantAtomicCreateCardModel
  ): void {
    this.appendStandardActionContent(container, cardModel);
  }

  private appendRelationActionBody(
    container: HTMLElement,
    cardModel: AiAssistantRelationCardModel
  ): void {
    this.appendActionMeta(container, cardModel.meta, {
      emphasized: true,
    });
    this.appendActionChips(container, cardModel.chips);
    this.appendActionSummary(container, cardModel.summary);
    this.appendActionTail(container, cardModel);
  }

  private appendUpdateActionBody(
    container: HTMLElement,
    cardModel: AiAssistantUpdateCardModel
  ): void {
    this.appendActionChips(container, cardModel.chips);
    if (cardModel.summary) {
      container.appendChild(
        setAiActionComponentName(
          createActionTextParagraphElement(
            cardModel.summary,
            AI_ASSISTANT_ACTION_TOKENS.typography.secondaryText
          ),
          'summary-paragraph'
        )
      );
    }
    if (cardModel.changes.length > 0) {
      container.appendChild(
        createActionAccentedSection(
          cardModel.changes.length === 1
            ? this.i18n.t('aiChat.section.change')
            : this.i18n.t('aiChat.section.changes'),
          this.createUpdateChangesContent(cardModel.changes)
        )
      );
    }
    if (cardModel.rationale) {
      container.appendChild(this.createUpdateWhySection(cardModel.rationale));
    }
    if (cardModel.provenance) {
      container.appendChild(
        this.createActionProvenanceText(cardModel.provenance)
      );
    }
    if (cardModel.error) {
      container.appendChild(
        createActionTextParagraphElement(
          cardModel.error,
          AI_ASSISTANT_ACTION_TOKENS.typography.error
        )
      );
    }
  }

  private createUpdateChangesContent(
    changes: AiAssistantUpdateCardModel['changes']
  ): HTMLDivElement {
    const list = document.createElement('div');
    list.style.display = 'flex';
    list.style.flexDirection = 'column';
    list.style.gap = '6px';
    setAiActionComponentName(list, 'update-changes-content');

    changes.forEach((entry) => {
      const row = document.createElement('div');
      setAiActionComponentName(row, 'update-change-row');
      row.style.paddingTop = '1px';
      row.style.paddingBottom = '1px';

      const label = createActionInlineLabel(entry.label);
      const value = createActionInlineValue(entry.value);

      const isLongField =
        entry.label === this.i18n.t('aiChat.field.title') ||
        entry.label === this.i18n.t('aiChat.field.description') ||
        entry.value.length > 72 ||
        entry.value.includes('\n');

      if (isLongField) {
        row.style.display = 'flex';
        row.style.flexDirection = 'column';
        row.style.gap = '2px';
        row.append(label, value);
      } else {
        row.style.display = 'grid';
        row.style.gridTemplateColumns = `${AI_ASSISTANT_ACTION_TOKENS.layout.keyValueLabelWidthPx}px minmax(0,1fr)`;
        row.style.columnGap =
          AI_ASSISTANT_ACTION_TOKENS.layout.keyValueColumnGap;
        row.style.alignItems = 'start';
        row.append(label, value);
      }

      list.appendChild(row);
    });

    return list;
  }

  private createUpdateWhySection(text: string): HTMLDivElement {
    const section = document.createElement('div');
    section.style.display = 'flex';
    section.style.flexDirection = 'column';
    section.style.gap = '2px';
    section.style.paddingTop = '1px';
    setAiActionComponentName(section, 'update-why-section');

    const heading = createActionSectionHeading(
      this.i18n.t('aiChat.section.why')
    );
    const body = createActionTextParagraphElement(
      text,
      AI_ASSISTANT_ACTION_TOKENS.typography.secondaryText
    );

    section.append(heading, body);
    return section;
  }

  private appendCreateGoalsActionBody(
    container: HTMLElement,
    cardModel: AiAssistantCreateGoalsCardModel
  ): void {
    this.appendStandardActionContent(container, cardModel);
    if (cardModel.items.length > 0) {
      container.appendChild(
        createActionSurfaceSection(
          cardModel.items.length === 1
            ? this.i18n.t('aiChat.section.goal')
            : this.i18n.t('aiChat.section.goals'),
          this.createActionEntityList(cardModel.items)
        )
      );
    }
    this.appendActionTail(container, cardModel);
  }

  private appendBlueprintActionBody(
    container: HTMLElement,
    cardModel: AiAssistantBlueprintCardModel
  ): void {
    this.appendActionMeta(container, cardModel.meta);
    this.appendActionChips(container, cardModel.chips);
    this.appendActionSummary(container, cardModel.summary);
    container.appendChild(this.createBlueprintPlanSummary(cardModel));
    if (cardModel.goals.length > 0) {
      const goalsSection = createActionInlineSection(
        cardModel.goals.length === 1
          ? this.i18n.t('aiChat.section.goal')
          : this.i18n.t('aiChat.section.goals'),
        this.createActionHierarchyList(cardModel.goals)
      );
      goalsSection.style.margin = '8px 0';
      container.appendChild(goalsSection);
    }
    if (cardModel.sequence.length > 0) {
      container.appendChild(
        createActionInlineSection(
          this.i18n.t('aiChat.section.sequence'),
          this.createActionSequenceList(cardModel.sequence)
        )
      );
    }
    if (cardModel.assumptions.length > 0) {
      container.appendChild(
        createActionInlineSection(
          cardModel.assumptions.length === 1
            ? this.i18n.t('aiChat.section.assumption')
            : this.i18n.t('aiChat.section.assumptions'),
          this.createActionTextList(cardModel.assumptions)
        )
      );
    }
    this.appendActionTail(container, cardModel);
  }

  private appendStandardActionContent(
    container: HTMLElement,
    cardModel: AiAssistantActionCardModel
  ): void {
    this.appendActionMeta(container, cardModel.meta);
    this.appendActionChips(container, cardModel.chips);
    this.appendActionSummary(container, cardModel.summary);
  }

  private appendActionMeta(
    container: HTMLElement,
    meta: string | null,
    options: {
      emphasized?: boolean;
    } = {}
  ): void {
    if (!meta) {
      return;
    }
    container.appendChild(
      options.emphasized
        ? createActionImportantMetaBlock(meta)
        : this.createActionMetaParagraph(meta)
    );
  }

  private appendActionChips(
    container: HTMLElement,
    chips: AiAssistantActionCardModel['chips']
  ): void {
    const tagRow = this.createActionTagRow(chips, {
      skipCount: 1,
    });
    if (tagRow) {
      container.appendChild(tagRow);
    }
  }

  private appendActionSummary(
    container: HTMLElement,
    summary: string | null
  ): void {
    if (!summary) {
      return;
    }
    container.appendChild(this.createActionSummaryParagraph(summary));
  }

  private appendActionTail(
    container: HTMLElement,
    cardModel: Pick<
      AiAssistantActionCardModel,
      'rationale' | 'provenance' | 'error'
    >
  ): void {
    if (cardModel.rationale) {
      container.appendChild(
        this.createActionSecondaryTextSection(
          this.i18n.t('aiChat.section.why'),
          cardModel.rationale
        )
      );
    }
    if (cardModel.provenance) {
      container.appendChild(
        this.createActionProvenanceText(cardModel.provenance)
      );
    }
    if (cardModel.error) {
      container.appendChild(
        createActionTextParagraphElement(
          cardModel.error,
          AI_ASSISTANT_ACTION_TOKENS.typography.error
        )
      );
    }
  }

  private applyIslandContainerStyles(): void {
    applyIslandFrame(this.container, MULTI_ISLAND_CHROME, {
      top: MULTI_ISLAND_CHROME.marginPx,
      right: MULTI_ISLAND_CHROME.marginPx,
      bottom: MULTI_ISLAND_CHROME.marginPx,
      borderLeft: CHAT_PANEL_BORDER,
      background: CHAT_PANEL_BACKGROUND,
      backdropFilter: 'none',
      overflow: 'hidden',
    });
  }

  private applyFullBleedContainerStyles(): void {
    applyIslandFrame(this.container, FULL_BLEED_ISLAND_CHROME, {
      top: FULL_BLEED_ISLAND_CHROME.marginPx,
      right: FULL_BLEED_ISLAND_CHROME.marginPx,
      bottom: FULL_BLEED_ISLAND_CHROME.marginPx,
      border: 'none',
      borderLeft:
        '1px solid color-mix(in srgb, var(--border-default) 92%, transparent)',
      background: 'var(--surface-base)',
      boxShadow: 'none',
      backdropFilter: 'none',
      overflow: 'visible',
    });
  }

  private createFlatSurface(
    radiusPx = CHAT_PANEL_SURFACE_RADIUS_PX
  ): HTMLDivElement {
    return this.createPanelSurface({
      radiusPx,
      background: CHAT_PANEL_BACKGROUND,
      border: CHAT_PANEL_SURFACE_BORDER,
    });
  }

  private createSubtleSurface(
    radiusPx = CHAT_PANEL_SURFACE_RADIUS_PX
  ): HTMLDivElement {
    return this.createPanelSurface({
      radiusPx,
      background: CHAT_PANEL_SUBTLE_BACKGROUND,
      border: CHAT_PANEL_SUBTLE_BORDER,
    });
  }

  private createPanelSurface(options: {
    radiusPx: number;
    background: string;
    border?: string;
  }): HTMLDivElement {
    const surface = createSurface();
    surface.style.boxSizing = 'border-box';
    surface.style.border = options.border ?? CHAT_PANEL_SURFACE_BORDER;
    surface.style.borderRadius = `${options.radiusPx}px`;
    surface.style.background = options.background;
    return surface;
  }

  private createQuietPillButton(options: {
    text: string;
    title: string;
    ariaLabel: string;
    onClick: (event: MouseEvent) => void;
  }): HTMLButtonElement {
    return createTextButton({
      text: options.text,
      tone: 'text',
      size: 'sm',
      title: options.title,
      ariaLabel: options.ariaLabel,
      onClick: options.onClick,
      className:
        '!h-8 !rounded-full !border !border-border !bg-surface-hover !px-3 !text-xs !font-semibold !text-secondary-foreground hover:!bg-card hover:!text-foreground',
    });
  }

  private createPrimaryPillButton(options: {
    text: string;
    title: string;
    ariaLabel: string;
    onClick: (event: MouseEvent) => void;
  }): HTMLButtonElement {
    return createTextButton({
      text: options.text,
      tone: 'primary',
      size: 'sm',
      title: options.title,
      ariaLabel: options.ariaLabel,
      onClick: options.onClick,
      className:
        '!h-8 !rounded-full !px-3.5 !text-xs !font-semibold tracking-[0.01em] shadow-none',
    });
  }

  private createPrimaryIconButton(options: {
    icon: IconName;
    title: string;
    ariaLabel: string;
    onClick: (event: MouseEvent) => void;
  }): HTMLButtonElement {
    return createIconButton({
      icon: options.icon,
      title: options.title,
      ariaLabel: options.ariaLabel,
      onClick: options.onClick,
      size: 'sm',
      tone: 'soft',
      className:
        '!h-8 !w-8 !rounded-full !border-transparent !bg-primary !text-primary-foreground shadow-none hover:!bg-primary-hover disabled:!border-border disabled:!bg-surface-muted disabled:!text-muted-foreground',
    });
  }

  private createQuietIconButton(options: {
    icon: IconName;
    title: string;
    ariaLabel: string;
    onClick: (event: MouseEvent) => void;
    size?: 'sm' | 'md' | 'lg';
    tone?: 'soft' | 'secondary' | 'text' | 'danger';
    surface?: 'outlined' | 'plain';
    className?: string;
  }): HTMLButtonElement {
    const surfaceClass =
      options.surface === 'plain'
        ? '!border-transparent !bg-transparent hover:!bg-surface-muted'
        : '!border-border !bg-surface-hover hover:!bg-card';
    return createIconButton({
      icon: options.icon,
      title: options.title,
      ariaLabel: options.ariaLabel,
      onClick: options.onClick,
      size: options.size ?? 'sm',
      tone: options.tone ?? 'text',
      className:
        `!rounded-full border ${surfaceClass} ${options.className ?? ''}`.trim(),
    });
  }

  private createSuggestionButton(options: {
    text: string;
    title: string;
    onClick: (event: MouseEvent) => void;
  }): HTMLButtonElement {
    const button = this.createQuietPillButton({
      text: options.text,
      title: options.title,
      ariaLabel: options.title,
      onClick: options.onClick,
    });
    button.classList.remove('truncate');
    button.style.height = 'auto';
    button.style.whiteSpace = 'normal';
    button.style.lineHeight = '1.55';
    button.style.padding = '8px 10px';
    return button;
  }

  private createReviewFindingsCard(
    review: AiAssistantReviewFindings
  ): HTMLDivElement {
    const card = this.createFlatSurface(20);
    card.style.display = 'flex';
    card.style.flexDirection = 'column';
    card.style.gap = '12px';
    card.style.width = '100%';
    card.style.maxWidth = '94%';
    card.style.padding = '14px';

    const header = document.createElement('div');
    header.style.display = 'flex';
    header.style.flexDirection = 'column';
    header.style.gap = '6px';

    const label = document.createElement('span');
    label.textContent = review.title;
    label.style.fontSize = CHAT_FONT_SIZE_LABEL;
    label.style.fontWeight = '700';
    label.style.letterSpacing = '0.08em';
    label.style.textTransform = 'uppercase';
    label.style.color = CHAT_TEXT_MUTED;
    header.appendChild(label);

    if (review.summary) {
      const summary = document.createElement('p');
      summary.textContent = review.summary;
      summary.style.margin = '0';
      summary.style.fontSize = CHAT_FONT_SIZE_BODY;
      summary.style.lineHeight = '1.6';
      summary.style.color = CHAT_TEXT_BODY;
      header.appendChild(summary);
    }

    card.append(header);

    if (typeof review.readinessScore === 'number' || review.readinessVerdict) {
      const readiness = document.createElement('div');
      readiness.style.display = 'flex';
      readiness.style.alignItems = 'center';
      readiness.style.flexWrap = 'wrap';
      readiness.style.gap = '8px';

      if (typeof review.readinessScore === 'number') {
        const readinessTone = getAiAssistantReadinessBadgeTone(
          review.readinessScore
        );
        readiness.appendChild(
          createActionTagElement(
            this.i18n.t('aiChat.review.readiness', {
              score: review.readinessScore,
            }),
            {
              background: readinessTone.background,
              color: readinessTone.color,
              border: readinessTone.border,
            }
          )
        );
      }

      if (review.readinessVerdict) {
        const verdict = document.createElement('span');
        verdict.textContent = review.readinessVerdict;
        verdict.style.fontSize = CHAT_FONT_SIZE_META;
        verdict.style.lineHeight = '1.5';
        verdict.style.color = CHAT_TEXT_SECONDARY;
        readiness.appendChild(verdict);
      }

      card.appendChild(readiness);
    }

    const findings = document.createElement('div');
    findings.style.display = 'flex';
    findings.style.flexDirection = 'column';
    findings.style.gap = '10px';

    review.findings.forEach((finding) => {
      const item = this.createSubtleSurface(16);
      item.style.display = 'flex';
      item.style.flexDirection = 'column';
      item.style.gap = '6px';
      item.style.padding = '11px 12px';

      const header = document.createElement('div');
      header.style.display = 'flex';
      header.style.alignItems = 'flex-start';
      header.style.flexWrap = 'wrap';
      header.style.gap = '8px';

      const severityTone = getAiAssistantFindingSeverityBadgeTone(
        finding.severity
      );
      const severity = createActionTagElement(finding.severity, {
        background: severityTone.background,
        color: severityTone.color,
        border: severityTone.border,
      });

      const title = document.createElement('p');
      title.textContent = finding.title;
      title.style.margin = '0';
      title.style.fontSize = CHAT_FONT_SIZE_BODY;
      title.style.fontWeight = '600';
      title.style.lineHeight = '1.45';
      title.style.color = CHAT_TEXT_PRIMARY;

      const category = document.createElement('p');
      category.textContent = finding.category;
      category.style.margin = '0';
      category.style.fontSize = CHAT_FONT_SIZE_LABEL;
      category.style.fontWeight = '600';
      category.style.letterSpacing = '0.04em';
      category.style.textTransform = 'uppercase';
      category.style.color = CHAT_TEXT_SUBTLE;

      const detail = document.createElement('p');
      detail.textContent = finding.detail;
      detail.style.margin = '0';
      detail.style.fontSize = CHAT_FONT_SIZE_META;
      detail.style.lineHeight = '1.6';
      detail.style.color = CHAT_TEXT_BODY;

      const text = document.createElement('div');
      text.style.display = 'flex';
      text.style.flexDirection = 'column';
      text.style.gap = '4px';
      text.style.minWidth = '0';
      text.style.flex = '1';
      text.append(title, category);

      header.append(severity, text);
      item.append(header, detail);
      findings.appendChild(item);
    });

    card.appendChild(findings);
    return card;
  }

  private formatMessageTime(timestamp: number): string {
    try {
      return this.i18n.formatDate(timestamp, {
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return '';
    }
  }

  private async copyMessage(message: AiAssistantMessage): Promise<void> {
    try {
      await navigator.clipboard.writeText(message.content);
      this.setCopyFeedback(message.id, 'copied');
    } catch {
      this.setCopyFeedback(message.id, 'failed');
    }
  }

  private setCopyFeedback(
    messageId: string,
    status: 'copied' | 'failed'
  ): void {
    this.copyFeedback = { messageId, status };
    if (this.copyFeedbackTimer !== null) {
      window.clearTimeout(this.copyFeedbackTimer);
    }
    this.copyFeedbackTimer = window.setTimeout(() => {
      this.copyFeedback = null;
      this.copyFeedbackTimer = null;
      this.render();
    }, 1400);
    this.render();
  }

  private resetCopyFeedback(): void {
    this.copyFeedback = null;
    if (this.copyFeedbackTimer !== null) {
      window.clearTimeout(this.copyFeedbackTimer);
      this.copyFeedbackTimer = null;
    }
  }

  private createCopyMessageButton(
    message: AiAssistantMessage
  ): HTMLButtonElement {
    const feedbackForMessage =
      this.copyFeedback?.messageId === message.id ? this.copyFeedback : null;
    const copyButton = this.createQuietIconButton({
      icon:
        feedbackForMessage?.status === 'copied'
          ? 'check'
          : feedbackForMessage?.status === 'failed'
            ? 'x-mark'
            : 'square-2-stack',
      size: 'sm',
      tone: feedbackForMessage?.status === 'failed' ? 'danger' : 'text',
      title: feedbackForMessage
        ? feedbackForMessage.status === 'copied'
          ? this.i18n.t('aiChat.copy.copied')
          : this.i18n.t('aiChat.copy.failed')
        : this.i18n.t('aiChat.copy.action'),
      ariaLabel: this.i18n.t('aiChat.copy.action'),
      surface: 'plain',
      className:
        feedbackForMessage?.status === 'copied'
          ? '!h-6 !w-6 !bg-success-subtle !text-success-emphasis'
          : '!h-6 !w-6 !text-muted-foreground',
      onClick: () => {
        void this.copyMessage(message);
      },
    });
    copyButton.style.transition =
      'transform 140ms ease, color 140ms ease, border-color 140ms ease';
    copyButton.style.transform =
      feedbackForMessage?.status === 'copied' ? 'scale(1.08)' : 'scale(1)';
    return copyButton;
  }

  private createMessageContent(message: AiAssistantMessage): HTMLElement {
    if (message.role === 'assistant') {
      return this.markdownRenderer.render(message.content);
    }

    const content = document.createElement('div');
    content.style.whiteSpace = 'pre-wrap';
    content.style.wordBreak = 'break-word';
    content.textContent = message.content;
    return content;
  }

  private getReplyButtonLabel(
    replyProgress: AiAssistantReplyProgress | null
  ): string {
    switch (replyProgress?.phase) {
      case 'drafting':
        return this.i18n.t('aiChat.progress.draftingShort');
      case 'repairing':
        return this.i18n.t('aiChat.progress.repairingShort');
      case 'instructions':
      case 'routing':
      case 'tools':
      default:
        return this.i18n.t('aiChat.progress.workingShort');
    }
  }

  private getReplyProgressLabel(
    replyProgress: AiAssistantReplyProgress | null
  ): string {
    switch (replyProgress?.phase) {
      case 'drafting':
        return this.i18n.t('aiChat.progress.draftingLabel');
      case 'repairing':
        return this.i18n.t('aiChat.progress.repairingLabel');
      case 'instructions':
        return this.i18n.t('aiChat.progress.instructionsLabel');
      case 'tools':
        return this.i18n.t('aiChat.progress.toolsLabel');
      case 'routing':
        return this.i18n.t('aiChat.progress.routingLabel');
      default:
        return this.i18n.t('aiChat.progress.thinking');
    }
  }

  private getReplyProgressDetail(
    replyProgress: AiAssistantReplyProgress | null
  ): string {
    switch (replyProgress?.phase) {
      case 'drafting':
        return this.i18n.t('aiChat.progress.draftingDetail');
      case 'repairing':
        return this.i18n.t('aiChat.progress.repairingDetail');
      case 'instructions':
        return this.i18n.t('aiChat.progress.instructionsDetail');
      case 'tools':
        return this.i18n.t('aiChat.progress.toolsDetail');
      case 'routing':
        return this.i18n.t('aiChat.progress.routingDetail');
      default:
        return this.i18n.t('aiChat.progress.defaultDetail');
    }
  }

  private getKindLabel(kind: AiAssistantCanvasElement['kind']): string {
    switch (kind) {
      case 'goal':
        return this.i18n.t('aiChat.kind.goal');
      case 'story':
        return this.i18n.t('aiChat.kind.story');
      case 'task':
      default:
        return this.i18n.t('aiChat.kind.task');
    }
  }
}
