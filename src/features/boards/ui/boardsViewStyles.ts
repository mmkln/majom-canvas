const STYLE_ELEMENT_ID = 'majom-boards-view-styles';

export const boardsViewClassNames = {
  root: 'majom-boards',
  surfaceRoot: 'majom-boards__surface-root',
  overlayRoot: 'majom-boards__overlay-root',
  modalRoot: 'majom-boards__modal-root',
  shell: 'majom-boards__shell',
  header: 'majom-boards__header',
  titleBlock: 'majom-boards__title-block',
  titleRow: 'majom-boards__title-row',
  title: 'majom-boards__title',
  titleButton: 'majom-boards__title-button',
  titleEditInput: 'majom-boards__title-edit-input',
  boardPickerButton: 'majom-boards__board-picker-button',
  boardPickerButtonContent: 'majom-boards__board-picker-button-content',
  headerActions: 'majom-boards__header-actions',
  headerMenuButton: 'majom-boards__header-menu-button',
  boardPickerPopover: 'majom-boards-board-picker',
  boardPickerSearchWrap: 'majom-boards-board-picker__search-wrap',
  boardPickerSearchIcon: 'majom-boards-board-picker__search-icon',
  boardPickerSearchInput: 'majom-boards-board-picker__search-input',
  boardPickerChips: 'majom-boards-board-picker__chips',
  boardPickerChip: 'majom-boards-board-picker__chip',
  boardPickerChipSelected: 'majom-boards-board-picker__chip is-selected',
  boardPickerSections: 'majom-boards-board-picker__sections',
  boardPickerSection: 'majom-boards-board-picker__section',
  boardPickerSectionTitle: 'majom-boards-board-picker__section-title',
  boardPickerSectionToggle: 'majom-boards-board-picker__section-toggle',
  boardPickerSectionIconCollapsed:
    'majom-boards-board-picker__section-icon--collapsed',
  boardPickerGrid: 'majom-boards-board-picker__grid',
  boardPickerCard: 'majom-boards-board-picker__card',
  boardPickerCardSelected: 'majom-boards-board-picker__card is-selected',
  boardPickerCardButton: 'majom-boards-board-picker__card-button',
  boardPickerCreateCard: 'majom-boards-board-picker__create-card',
  boardPickerStarButton: 'majom-boards-board-picker__star-button',
  boardPickerStarButtonActive:
    'majom-boards-board-picker__star-button is-active',
  boardPickerActionsButton: 'majom-boards-board-picker__actions-button',
  boardPickerActionsMenu: 'majom-boards-board-picker-actions',
  boardPickerActionsInputRow: 'majom-boards-board-picker-actions__input-row',
  boardPickerActionsInput: 'majom-boards-board-picker-actions__input',
  boardPickerCover: 'majom-boards-board-picker__cover',
  boardPickerCoverA: 'majom-boards-board-picker__cover--a',
  boardPickerCoverB: 'majom-boards-board-picker__cover--b',
  boardPickerCoverC: 'majom-boards-board-picker__cover--c',
  boardPickerCoverD: 'majom-boards-board-picker__cover--d',
  boardPickerCoverE: 'majom-boards-board-picker__cover--e',
  boardPickerCoverF: 'majom-boards-board-picker__cover--f',
  boardPickerCoverInitial: 'majom-boards-board-picker__cover-initial',
  boardPickerCardTitle: 'majom-boards-board-picker__card-title',
  boardPickerEmpty: 'majom-boards-board-picker__empty',
  input: 'majom-boards__input',
  primaryButton: 'majom-boards__button majom-boards__button--primary',
  quietButton: 'majom-boards__button majom-boards__button--quiet',
  dangerButton: 'majom-boards__button majom-boards__button--danger',
  iconButton: 'majom-boards__icon-button',
  dangerIconButton:
    'majom-boards__icon-button majom-boards__icon-button--danger',
  body: 'majom-boards__body',
  canvas: 'majom-boards__canvas',
  column: 'majom-boards__column',
  columnHeader: 'majom-boards__column-header',
  columnTitleButton: 'majom-boards__column-title-button',
  columnTitleInput: 'majom-boards__column-title-input',
  columnTitle: 'majom-boards__column-title',
  columnMenuButton: 'majom-boards__column-menu-button',
  cards: 'majom-boards__cards',
  card: 'majom-boards__card',
  cardCompleted: 'majom-boards__card is-complete',
  cardMirror: 'majom-boards__card--mirror',
  cardOpenButton: 'majom-boards__card-open',
  cardCompleteToggle: 'majom-boards__card-complete-toggle',
  cardCompleteToggleCompleted: 'majom-boards__card-complete-toggle is-complete',
  cardSourceLabel: 'majom-boards__card-source-label',
  cardTags: 'majom-boards__card-tags',
  cardTag: 'majom-boards__card-tag',
  cardTagDot: 'majom-boards__card-tag-dot',
  cardTagLabel: 'majom-boards__card-tag-label',
  cardTitle: 'majom-boards__card-title',
  cardBadges: 'majom-boards__card-badges',
  cardBadge: 'majom-boards__card-badge',
  cardBadgePlain: 'majom-boards__card-badge majom-boards__card-badge--plain',
  cardBadgeNeutral:
    'majom-boards__card-badge majom-boards__card-badge--neutral',
  cardBadgeTask: 'majom-boards__card-badge majom-boards__card-badge--task',
  cardBadgeStory: 'majom-boards__card-badge majom-boards__card-badge--story',
  cardBadgeGoal: 'majom-boards__card-badge majom-boards__card-badge--goal',
  cardComposer: 'majom-boards__card-composer',
  cardComposerCollapsed: 'majom-boards__card-composer-collapsed',
  cardComposerExpanded: 'majom-boards__card-composer-expanded',
  cardComposerTextarea: 'majom-boards__card-composer-textarea',
  textarea: 'majom-boards__textarea',
  composerActions: 'majom-boards__composer-actions',
  composerCancelButton: 'majom-boards__composer-cancel',
  columnComposer: 'majom-boards__column-composer',
  columnComposerCollapsedPanel:
    'majom-boards__column-composer majom-boards__column-composer--collapsed',
  columnComposerExpandedPanel:
    'majom-boards__column-composer majom-boards__column-composer--expanded',
  columnComposerCollapsed: 'majom-boards__column-composer-collapsed',
  columnComposerExpanded: 'majom-boards__column-composer-expanded',
  listComposerTextarea: 'majom-boards__list-composer-textarea',
  empty: 'majom-boards__empty',
  emptyContent: 'majom-boards__empty-content',
  emptyTitle: 'majom-boards__empty-title',
  emptyCopy: 'majom-boards__empty-copy',
  messageWrapper: 'majom-boards__message-wrapper',
  messageLabel: 'majom-boards__message-label',
} as const;

export const boardsModalClassNames = {
  container: 'majom-boards-modal',
  body: 'majom-boards-modal__body',
  meta: 'majom-boards-modal__meta',
  field: 'majom-boards-modal__field',
  label: 'majom-boards-modal__label',
  titleInput: 'majom-boards-modal__title-input',
  description: 'majom-boards-modal__description',
  hint: 'majom-boards-modal__hint',
  footerRow: 'majom-boards-modal__footer-row',
  cardBack: 'majom-boards-cardback',
  hiddenShellPart: 'majom-boards-cardback__hidden-shell-part',
  topbar: 'majom-boards-cardback__topbar',
  topbarStart: 'majom-boards-cardback__topbar-start',
  listBadge: 'majom-boards-cardback__list-badge',
  sourceLabel: 'majom-boards-cardback__source-label',
  movePopover: 'majom-boards-cardback__move-popover',
  movePopoverHeader: 'majom-boards-cardback__move-popover-header',
  movePopoverTitle: 'majom-boards-cardback__move-popover-title',
  movePopoverBody: 'majom-boards-cardback__move-popover-body',
  movePopoverContent: 'majom-boards-cardback__move-popover-content',
  moveTabs: 'majom-boards-cardback__move-tabs',
  moveTab: 'majom-boards-cardback__move-tab',
  moveTabSelected: 'majom-boards-cardback__move-tab is-selected',
  moveSectionTitle: 'majom-boards-cardback__move-section-title',
  moveFields: 'majom-boards-cardback__move-fields',
  moveField: 'majom-boards-cardback__move-field',
  moveLabel: 'majom-boards-cardback__move-label',
  moveSelect: 'majom-boards-cardback__move-select',
  moveActions: 'majom-boards-cardback__move-actions',
  moveButton: 'majom-boards-cardback__move-button',
  listActionsPopover: 'majom-boards-list-actions',
  listActionsHeader: 'majom-boards-list-actions__header',
  listActionsTitle: 'majom-boards-list-actions__title',
  listActionsBody: 'majom-boards-list-actions__body',
  listActionsList: 'majom-boards-list-actions__list',
  listActionsItem: 'majom-boards-list-actions__item',
  listActionsButton: 'majom-boards-list-actions__button',
  listActionsDivider: 'majom-boards-list-actions__divider',
  listActionsSection: 'majom-boards-list-actions__section',
  listActionsSectionButton: 'majom-boards-list-actions__section-button',
  listActionsUpgrade: 'majom-boards-list-actions__upgrade',
  listActionsUpgradeTitle: 'majom-boards-list-actions__upgrade-title',
  listActionsUpgradeCopy: 'majom-boards-list-actions__upgrade-copy',
  importModal: 'majom-boards-import-modal',
  importLayout: 'majom-boards-import__layout',
  importReview: 'majom-boards-import__review',
  importPanel: 'majom-boards-import__panel',
  importSidePanel: 'majom-boards-import__side-panel',
  importField: 'majom-boards-import__field',
  importSourceHeader: 'majom-boards-import__source-header',
  importGuide: 'majom-boards-import__guide',
  importGuideActions: 'majom-boards-import__guide-actions',
  importGuideButton: 'majom-boards-import__guide-button',
  importGuideHelp: 'majom-boards-import__guide-help',
  importLabel: 'majom-boards-import__label',
  importSource: 'majom-boards-import__source',
  importSelect: 'majom-boards-import__select',
  importPreviewPanel: 'majom-boards-import__preview',
  importReviewHeader: 'majom-boards-import__review-header',
  importReviewEyebrow: 'majom-boards-import__review-eyebrow',
  importReviewHeadline: 'majom-boards-import__review-headline',
  importPreviewTitle: 'majom-boards-import__preview-title',
  importEmpty: 'majom-boards-import__empty',
  importPlanGroups: 'majom-boards-import__plan-groups',
  importPlanGroup: 'majom-boards-import__plan-group',
  importPlanGroupHeader: 'majom-boards-import__plan-group-header',
  importPlanGroupTitle: 'majom-boards-import__plan-group-title',
  importItems: 'majom-boards-import__items',
  importItem: 'majom-boards-import__item',
  importItemEntity: 'majom-boards-import__item-entity',
  importItemMain: 'majom-boards-import__item-main',
  importItemMeta: 'majom-boards-import__item-meta',
  importDiagnostics: 'majom-boards-import__diagnostics',
  importDiagnosticWarning:
    'majom-boards-import__diagnostic majom-boards-import__diagnostic--warning',
  importDiagnosticError:
    'majom-boards-import__diagnostic majom-boards-import__diagnostic--error',
  importMessage: 'majom-boards-import__message',
  importActions: 'majom-boards-import__actions',
  importActionButton: 'majom-boards-import__action-button',
  importActionButtonPrimary:
    'majom-boards-import__action-button majom-boards-import__action-button--primary',
  importActionButtonSecondary:
    'majom-boards-import__action-button majom-boards-import__action-button--secondary',
  exportModal: 'majom-boards-export-modal',
  exportContent: 'majom-boards-export__content',
  exportMeta: 'majom-boards-export__meta',
  exportOutput: 'majom-boards-export__output',
  cardActionsPopover: 'majom-boards-card-actions',
  cardActionsBody: 'majom-boards-card-actions__body',
  cardActionsList: 'majom-boards-card-actions__list',
  cardActionsItem: 'majom-boards-card-actions__item',
  cardActionsButton: 'majom-boards-card-actions__button',
  cardActionsDivider: 'majom-boards-card-actions__divider',
  topbarActions: 'majom-boards-cardback__topbar-actions',
  iconButton: 'majom-boards-cardback__icon-button',
  layout: 'majom-boards-cardback__layout',
  main: 'majom-boards-cardback__main',
  aside: 'majom-boards-cardback__aside',
  section: 'majom-boards-cardback__section',
  sectionIcon: 'majom-boards-cardback__section-icon',
  sectionMain: 'majom-boards-cardback__section-main',
  sectionHeader: 'majom-boards-cardback__section-header',
  sectionTitle: 'majom-boards-cardback__section-title',
  sectionActions: 'majom-boards-cardback__section-actions',
  titleSection: 'majom-boards-cardback__title-section',
  doneButton: 'majom-boards-cardback__done-button',
  doneButtonCompleted: 'majom-boards-cardback__done-button is-complete',
  titleEditor: 'majom-boards-cardback__title-editor',
  quickActions: 'majom-boards-cardback__quick-actions',
  quickActionList: 'majom-boards-cardback__quick-action-list',
  quickActionButton: 'majom-boards-cardback__quick-action-button',
  labelsHost: 'majom-boards-cardback__labels-host',
  labelsSection: 'majom-boards-cardback__labels-section',
  labelsTitle: 'majom-boards-cardback__labels-title',
  labelsList: 'majom-boards-cardback__labels-list',
  labelSwatch: 'majom-boards-cardback__label-swatch',
  labelAddButton: 'majom-boards-cardback__label-add-button',
  labelPickerPopover: 'majom-boards-cardback__label-picker-popover',
  entityLinksHost: 'majom-boards-cardback__entity-links-host',
  entityLinksMessage: 'majom-boards-cardback__entity-links-message',
  entityLinksList: 'majom-boards-cardback__entity-links-list',
  entityLinkItem: 'majom-boards-cardback__entity-link-item',
  entityLinkIcon: 'majom-boards-cardback__entity-link-icon',
  entityLinkContent: 'majom-boards-cardback__entity-link-content',
  entityLinkTitle: 'majom-boards-cardback__entity-link-title',
  entityLinkMeta: 'majom-boards-cardback__entity-link-meta',
  entityLinkMenuTriggerButton:
    'majom-boards-cardback__entity-link-menu-trigger',
  entityLinkMenuPopover: 'majom-boards-cardback__entity-link-menu',
  entityLinkMenuList: 'majom-boards-cardback__entity-link-menu-list',
  entityLinkMenuItem: 'majom-boards-cardback__entity-link-menu-item',
  entityLinkMenuButton: 'majom-boards-cardback__entity-link-menu-button',
  entityLinkMenuDangerButton:
    'majom-boards-cardback__entity-link-menu-button majom-boards-cardback__entity-link-menu-button--danger',
  entityLinkPicker: 'majom-boards-cardback__entity-link-picker',
  entityLinkPickerField: 'majom-boards-cardback__entity-link-picker-field',
  entityLinkPickerInput: 'majom-boards-cardback__entity-link-picker-input',
  entityLinkPickerResults: 'majom-boards-cardback__entity-link-picker-results',
  entityLinkPickerList: 'majom-boards-cardback__entity-link-picker-list',
  entityLinkPickerButton: 'majom-boards-cardback__entity-link-picker-button',
  checklistPopover: 'majom-boards-cardback__checklist-popover',
  checklistPopoverHeader: 'majom-boards-cardback__checklist-popover-header',
  checklistPopoverTitle: 'majom-boards-cardback__checklist-popover-title',
  checklistPopoverClose: 'majom-boards-cardback__checklist-popover-close',
  checklistPopoverForm: 'majom-boards-cardback__checklist-popover-form',
  checklistPopoverLabel: 'majom-boards-cardback__checklist-popover-label',
  checklistPopoverInput: 'majom-boards-cardback__checklist-popover-input',
  checklistPopoverActions: 'majom-boards-cardback__checklist-popover-actions',
  checklistPopoverSubmit: 'majom-boards-cardback__checklist-popover-submit',
  checklistsHost: 'majom-boards-cardback__checklists-host',
  checklistsMessage: 'majom-boards-cardback__checklists-message',
  checklistsList: 'majom-boards-cardback__checklists-list',
  checklist: 'majom-boards-cardback__checklist',
  checklistHeader: 'majom-boards-cardback__checklist-header',
  checklistTitle: 'majom-boards-cardback__checklist-title',
  checklistActions: 'majom-boards-cardback__checklist-actions',
  checklistActionButton: 'majom-boards-cardback__checklist-action-button',
  checklistProgressRow: 'majom-boards-cardback__checklist-progress-row',
  checklistProgress: 'majom-boards-cardback__checklist-progress',
  checklistProgressTrack: 'majom-boards-cardback__checklist-progress-track',
  checklistProgressBar: 'majom-boards-cardback__checklist-progress-bar',
  checkItemList: 'majom-boards-cardback__checkitem-list',
  checkItem: 'majom-boards-cardback__checkitem',
  checkItemCheckbox: 'majom-boards-cardback__checkitem-checkbox',
  checkItemTitle: 'majom-boards-cardback__checkitem-title',
  checkItemTitleComplete: 'majom-boards-cardback__checkitem-title is-complete',
  checkItemTitleInput: 'majom-boards-cardback__checkitem-title-input',
  checkItemMenuTriggerButton: 'majom-boards-cardback__checkitem-menu-trigger',
  checkItemMenuPopover: 'majom-boards-cardback__checkitem-menu',
  checkItemMenuList: 'majom-boards-cardback__checkitem-menu-list',
  checkItemMenuItem: 'majom-boards-cardback__checkitem-menu-item',
  checkItemMenuButton: 'majom-boards-cardback__checkitem-menu-button',
  checkItemCollapsedComposer:
    'majom-boards-cardback__checkitem-collapsed-composer',
  checkItemComposer: 'majom-boards-cardback__checkitem-composer',
  checkItemComposerInput: 'majom-boards-cardback__checkitem-composer-input',
  checkItemComposerActions: 'majom-boards-cardback__checkitem-composer-actions',
  checkItemComposerPrimaryActions:
    'majom-boards-cardback__checkitem-composer-primary-actions',
  checkItemComposerMetaActions:
    'majom-boards-cardback__checkitem-composer-meta-actions',
  checkItemMetaButton: 'majom-boards-cardback__checkitem-meta-button',
  descriptionEditor: 'majom-boards-cardback__description-editor',
  placeholderPanel: 'majom-boards-cardback__placeholder-panel',
  editorActions: 'majom-boards-cardback__editor-actions',
  activityInput: 'majom-boards-cardback__activity-input',
  activityList: 'majom-boards-cardback__activity-list',
  activityItem: 'majom-boards-cardback__activity-item',
  avatar: 'majom-boards-cardback__avatar',
  quickEditorOverlay: 'majom-boards-quick-editor-overlay',
  quickEditor: 'majom-boards-quick-editor',
  quickEditorForm: 'majom-boards-quick-editor__form',
  quickEditorCard: 'majom-boards-quick-editor__card',
  quickEditorCardMirror: 'majom-boards-quick-editor__card--mirror',
  quickEditorCardInner: 'majom-boards-quick-editor__card-inner',
  quickEditorTitle: 'majom-boards-quick-editor__title',
  quickEditorSave: 'majom-boards-quick-editor__save',
  quickEditorActions: 'majom-boards-quick-editor__actions',
  quickEditorButtons: 'majom-boards-quick-editor__buttons',
  quickEditorButton: 'majom-boards-quick-editor__button',
  quickEditorDangerItem: 'majom-boards-quick-editor__danger-item',
  quickEditorDangerButton: 'majom-boards-quick-editor__button--danger',
  quickEditorNewBadge: 'majom-boards-quick-editor__new-badge',
} as const;

const BOARDS_VIEW_CSS = `
:root {
  --mb-shadow-card: 0 1px 1px color-mix(in srgb, var(--text-primary) 25%, transparent), 0 0 0 1px color-mix(in srgb, var(--text-primary) 6%, transparent);
  --mb-shadow-list: 0 1px 1px color-mix(in srgb, var(--text-primary) 16%, transparent), 0 0 1px color-mix(in srgb, var(--text-primary) 31%, transparent);
}

.majom-boards {
  --mb-text: var(--text-primary);
  --mb-board-column-title-text: var(--text-secondary);
  --mb-board-card-title-text: var(--text-primary);
  --mb-muted: var(--text-secondary);
  --mb-subtle: var(--text-muted);
  --mb-list: var(--surface-muted);
  --mb-card: var(--surface-base);
  --mb-card-hover: var(--surface-hover);
  --mb-blue: #0c66e4;
  --mb-blue-hover: #0055cc;
  --mb-danger: var(--status-danger-foreground);
  --mb-danger-soft: var(--status-danger-subtle);
  --mb-on-wallpaper-text: var(--workspace-dynamic-text-color, var(--text-primary));
  --mb-on-wallpaper-icon: var(--workspace-dynamic-icon-color, var(--text-primary));
  --mb-on-wallpaper-bg: var(--workspace-dynamic-header-bg, color-mix(in srgb, var(--surface-base) 24%, transparent));
  --mb-on-wallpaper-button-bg: var(--workspace-dynamic-button-bg, color-mix(in srgb, var(--text-primary) 10%, transparent));
  --mb-on-wallpaper-button-bg-hover: var(--workspace-dynamic-button-bg-hover, color-mix(in srgb, var(--text-primary) 16%, transparent));
  --mb-on-wallpaper-button-bg-active: var(--workspace-dynamic-button-bg-active, color-mix(in srgb, var(--text-primary) 22%, transparent));
  --mb-header-text: var(--mb-on-wallpaper-text);
  --mb-header-icon: var(--mb-on-wallpaper-icon);
  --mb-header-bg: var(--mb-on-wallpaper-bg);
  --mb-header-button-bg: var(--mb-on-wallpaper-button-bg);
  --mb-header-button-bg-hover: var(--mb-on-wallpaper-button-bg-hover);
  --mb-header-button-bg-active: var(--mb-on-wallpaper-button-bg-active);
  --mb-button-hover: color-mix(in srgb, var(--text-primary) 14%, transparent);
  --mb-button-active: color-mix(in srgb, var(--text-primary) 20%, transparent);
  --mb-list-button-hover: color-mix(in srgb, var(--text-primary) 8%, transparent);
  --mb-list-button-active: color-mix(in srgb, var(--text-primary) 14%, transparent);
  width: 100%;
  height: 100%;
  overflow: hidden;
  position: relative;
  color: var(--mb-text);
  background: transparent;
}

.majom-boards *,
.majom-boards *::before,
.majom-boards *::after {
  box-sizing: border-box;
}

.majom-boards__shell {
  display: flex;
  min-height: 0;
  height: 100%;
  flex-direction: column;
}

.majom-boards__surface-root {
  min-height: 0;
  height: 100%;
}

.majom-boards__overlay-root,
.majom-boards__modal-root {
  display: contents;
}

.majom-boards__header {
  display: flex;
  flex-shrink: 0;
  flex-direction: column;
  gap: 8px;
  padding: 8px 12px;
  background: var(--mb-header-bg);
  color: var(--mb-header-text);
  backdrop-filter: blur(10px);
}

.majom-boards__title-block {
  display: flex;
  min-width: 0;
  flex: 1;
  flex-direction: column;
  gap: 6px;
}

.majom-boards__title-row {
  display: flex;
  min-width: 0;
  align-items: center;
  gap: 4px;
}

.majom-boards__title {
  margin: 0;
  overflow: hidden;
  color: var(--mb-header-text);
  font-size: 18px;
  font-weight: 700;
  line-height: 24px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.majom-boards__title-button {
  display: block;
  max-width: 280px;
  min-width: 0;
  border: 0;
  border-radius: 6px;
  padding: 4px 8px;
  overflow: hidden;
  color: inherit;
  background: transparent;
  font: inherit;
  text-align: left;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: text;
}

.majom-boards__title-button:hover,
.majom-boards__title-button:focus-visible {
  background: var(--mb-header-button-bg-hover);
  outline: none;
}

.majom-boards__title-edit-input {
  max-width: 320px;
  min-width: min(260px, 70vw);
  height: 32px;
  color: var(--mb-text);
  font: inherit;
}

.majom-boards__board-picker-button,
.majom-boards__header-menu-button {
  height: 32px;
  border-radius: 6px;
  color: var(--mb-header-icon) !important;
  background: transparent !important;
}

.majom-boards__board-picker-button:hover,
.majom-boards__board-picker-button:focus-visible,
.majom-boards__board-picker-button:active,
.majom-boards__board-picker-button[aria-expanded="true"],
.majom-boards__header-menu-button:hover,
.majom-boards__header-menu-button:focus-visible,
.majom-boards__header-menu-button:active,
.majom-boards__header-menu-button[aria-expanded="true"],
.majom-boards__header-menu-button[data-boards-header-menu-open="true"] {
  color: var(--mb-header-icon) !important;
  background: var(--mb-header-button-bg-active) !important;
}

.majom-boards__board-picker-button {
  width: 50px;
}

.majom-boards__board-picker-button-content {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
}

.majom-boards__header-actions {
  display: flex;
  min-width: 0;
  flex-wrap: wrap;
  gap: 6px;
}

.majom-boards__header-menu-button {
  display: inline-flex;
  width: 32px;
  min-width: 32px;
  height: 32px;
  align-items: center;
  justify-content: center;
  border: 0;
  border-radius: 6px;
  padding: 0 !important;
  color: var(--mb-header-icon) !important;
  background: transparent !important;
  cursor: pointer;
}

.majom-boards .majom-boards__header .majom-boards__header-menu-button {
  color: var(--mb-header-icon) !important;
  background: transparent !important;
}

.majom-boards .majom-boards__header .majom-boards__header-menu-button:hover,
.majom-boards .majom-boards__header .majom-boards__header-menu-button:focus-visible,
.majom-boards .majom-boards__header .majom-boards__header-menu-button:active,
.majom-boards .majom-boards__header .majom-boards__header-menu-button[aria-expanded="true"],
.majom-boards .majom-boards__header .majom-boards__header-menu-button[data-boards-header-menu-open="true"] {
  color: var(--mb-header-icon) !important;
  background: var(--mb-header-button-bg-active) !important;
}

.majom-boards__body {
  display: flex;
  min-height: 0;
  flex: 1;
  flex-direction: column;
}

.majom-boards-board-picker {
  --mb-board-picker-bg: var(--surface-hover);
  --mb-board-picker-card-bg: var(--surface-base);
  --mb-board-picker-card-bg-hover: var(--surface-base);
  --mb-board-picker-create-card-bg: var(--surface-muted);
  --mb-board-picker-create-card-bg-hover: var(--surface-active);
  --mb-board-picker-inline-padding: 16px;
  width: min(560px, calc(100vw - 24px));
  max-height: min(640px, calc(100vh - 24px));
  overflow: hidden;
  border-radius: 10px;
  background: var(--mb-board-picker-bg);
  color: var(--mb-text);
  box-shadow:
    0 16px 40px color-mix(in srgb, var(--text-primary) 20%, transparent),
    0 0 0 1px color-mix(in srgb, var(--text-primary) 12%, transparent);
}

.majom-boards-board-picker__search-wrap {
  position: relative;
  padding: 16px var(--mb-board-picker-inline-padding) 10px;
}

.majom-boards-board-picker__search-icon {
  position: absolute;
  top: 50%;
  left: calc(var(--mb-board-picker-inline-padding) + 12px);
  color: var(--mb-muted);
  pointer-events: none;
  transform: translateY(-35%);
}

.majom-boards-board-picker__search-input {
  height: 36px;
  border-radius: 6px;
  padding-left: 32px;
}

.majom-boards-board-picker__chips {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding: 0 var(--mb-board-picker-inline-padding) 14px;
}

.majom-boards-board-picker__chip {
  height: 28px;
  flex: 0 0 auto;
  border: 1px solid color-mix(in srgb, var(--text-primary) 14%, transparent);
  border-radius: 7px;
  padding: 0 10px;
  color: #566277;
  background: var(--surface-base);
  font-size: 14px;
  font-weight: 600;
  line-height: 26px;
  cursor: pointer;
}

.majom-boards-board-picker__chip:hover {
  background: var(--surface-hover);
}

.majom-boards-board-picker__chip.is-selected {
  border-color: #0c66e4;
  color: #0c66e4;
  background: #e9f2ff;
}

.majom-boards-board-picker__sections {
  max-height: min(480px, calc(100vh - 154px));
  overflow-y: auto;
}

.majom-boards-board-picker__section {
  padding: 10px var(--mb-board-picker-inline-padding) 20px;
}

.majom-boards-board-picker__section-title {
  margin: 0 0 12px;
}

.majom-boards-board-picker__section-toggle {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border: 0;
  border-radius: 6px;
  padding: 2px 4px;
  color: var(--mb-muted);
  background: transparent;
  font-size: 14px;
  font-weight: 700;
  line-height: 20px;
  cursor: pointer;
}

.majom-boards-board-picker__section-toggle:hover,
.majom-boards-board-picker__section-toggle:focus-visible {
  background: var(--mb-list-button-hover);
  outline: none;
}

.majom-boards-board-picker__section-toggle svg {
  transition: transform 120ms ease;
}

.majom-boards-board-picker__section-icon--collapsed {
  transform: rotate(-90deg);
}

.majom-boards-board-picker__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(112px, 1fr));
  gap: 10px;
}

.majom-boards-board-picker__card {
  position: relative;
  min-width: 0;
  border: 0;
  border-radius: 7px;
  overflow: hidden;
  color: var(--mb-text);
  background: var(--mb-board-picker-card-bg);
  box-shadow: var(--mb-shadow-card);
}

.majom-boards-board-picker__grid .majom-boards-board-picker__card:hover,
.majom-boards-board-picker__grid .majom-boards-board-picker__card:focus-within,
.majom-boards-board-picker__grid .majom-boards-board-picker__card.is-selected:hover,
.majom-boards-board-picker__grid .majom-boards-board-picker__card.is-selected:focus-within {
  background: var(--mb-board-picker-card-bg-hover);
  box-shadow:
    0 1px 2px color-mix(in srgb, var(--text-primary) 30%, transparent),
    0 0 0 2px rgba(12, 102, 228, 0.42);
}

.majom-boards-board-picker__card-button {
  display: block;
  width: 100%;
  min-width: 0;
  border: 0;
  padding: 0;
  color: inherit;
  background: transparent;
  text-align: left;
  cursor: pointer;
}

.majom-boards-board-picker__card-button:focus-visible {
  outline: none;
}

.majom-boards-board-picker__create-card {
  display: flex;
  min-width: 0;
  min-height: 110px;
  align-items: center;
  justify-content: center;
  border: 0;
  border-radius: 7px;
  padding: 18px 16px;
  color: var(--mb-muted);
  background: var(--mb-board-picker-create-card-bg);
  font-size: 14px;
  font-weight: 400;
  line-height: 18px;
  text-align: center;
  cursor: pointer;
  box-shadow: var(--mb-shadow-card);
  white-space: normal;
}

.majom-boards-board-picker__grid .majom-boards-board-picker__create-card:hover,
.majom-boards-board-picker__grid .majom-boards-board-picker__create-card:focus-visible {
  background: var(--mb-board-picker-create-card-bg-hover);
  outline: none;
  box-shadow:
    0 1px 2px color-mix(in srgb, var(--text-primary) 30%, transparent),
    0 0 0 2px rgba(12, 102, 228, 0.42);
}

.majom-boards-board-picker__star-button {
  position: absolute;
  top: 6px;
  right: 6px;
  width: 26px;
  min-width: 26px;
  height: 26px;
  color: color-mix(in srgb, var(--surface-base) 90%, transparent) !important;
  background: color-mix(in srgb, var(--text-primary) 28%, transparent) !important;
  opacity: 0;
}

.majom-boards-board-picker__card:hover .majom-boards-board-picker__star-button,
.majom-boards-board-picker__card:focus-within .majom-boards-board-picker__star-button,
.majom-boards-board-picker__star-button.is-active {
  opacity: 1;
}

.majom-boards-board-picker__star-button:hover,
.majom-boards-board-picker__star-button:focus-visible,
.majom-boards-board-picker__star-button.is-active {
  color: #facc15 !important;
  background: color-mix(in srgb, var(--text-primary) 42%, transparent) !important;
}

.majom-boards-board-picker__actions-button {
  position: absolute;
  top: 6px;
  right: 38px;
  width: 26px;
  min-width: 26px;
  height: 26px;
  color: color-mix(in srgb, var(--surface-base) 90%, transparent) !important;
  background: color-mix(in srgb, var(--text-primary) 28%, transparent) !important;
  opacity: 0;
}

.majom-boards-board-picker__card:hover .majom-boards-board-picker__actions-button,
.majom-boards-board-picker__card:focus-within .majom-boards-board-picker__actions-button {
  opacity: 1;
}

.majom-boards-board-picker__actions-button:hover,
.majom-boards-board-picker__actions-button:focus-visible {
  color: var(--surface-base) !important;
  background: color-mix(in srgb, var(--text-primary) 42%, transparent) !important;
}

.majom-boards-board-picker-actions {
  min-width: 220px;
  overflow: hidden;
  border-radius: 10px;
}

.majom-boards-board-picker-actions__input-row {
  padding: 8px 10px;
}

.majom-boards-board-picker-actions__input {
  width: 100%;
}

.majom-boards-board-picker__cover {
  display: flex;
  height: 42px;
  align-items: center;
  justify-content: center;
  color: color-mix(in srgb, var(--surface-base) 92%, transparent);
}

.majom-boards-board-picker__cover--a {
  background: linear-gradient(135deg, #a33a32, #d65f45);
}

.majom-boards-board-picker__cover--b {
  background: linear-gradient(135deg, #0f766e, #38bdf8);
}

.majom-boards-board-picker__cover--c {
  background: linear-gradient(135deg, #6d5dfc, #f0abfc);
}

.majom-boards-board-picker__cover--d {
  background: linear-gradient(135deg, var(--text-secondary), var(--text-muted));
}

.majom-boards-board-picker__cover--e {
  background: linear-gradient(135deg, var(--status-success-foreground), #facc15);
}

.majom-boards-board-picker__cover--f {
  background: linear-gradient(135deg, var(--status-danger-foreground), var(--status-danger-hover));
}

.majom-boards-board-picker__cover-initial {
  font-size: 24px;
  font-weight: 800;
  line-height: 1;
  text-transform: uppercase;
}

.majom-boards-board-picker__card-title {
  display: -webkit-box;
  min-height: 42px;
  padding: 7px 8px 8px;
  overflow: hidden;
  color: var(--mb-text);
  font-size: 14px;
  font-weight: 400;
  line-height: 18px;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

.majom-boards-board-picker__empty {
  padding: 18px 8px 8px;
  color: var(--mb-muted);
  font-size: 14px;
  line-height: 20px;
  text-align: center;
}

.majom-boards__canvas {
  display: flex;
  min-height: 0;
  flex: 1;
  align-items: flex-start;
  gap: 12px;
  overflow-x: auto;
  overflow-y: hidden;
  padding: 12px 16px 16px;
}

.majom-boards__column,
.majom-boards__column-composer {
  width: 272px;
  flex: 0 0 272px;
  border-radius: 10px;
  background: var(--mb-list);
  box-shadow: var(--mb-shadow-list);
}

.majom-boards__column {
  display: flex;
  height: auto;
  max-height: 100%;
  min-height: 0;
  align-self: flex-start;
  flex-direction: column;
}

.majom-boards__column-header {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  gap: 8px;
  padding: 10px 8px 0px 12px;
}

.majom-boards__column-title-button {
  min-width: 0;
  flex: 1;
  border: 0;
  border-radius: 4px;
  padding: 4px 6px;
  color: inherit;
  background: transparent;
  text-align: left;
}

.majom-boards__column-title-button:hover,
.majom-boards__column-title-button:focus-visible {
  background: color-mix(in srgb, var(--text-primary) 8%, transparent);
  outline: none;
}

.majom-boards__column-title {
  display: block;
  min-width: 0;
  overflow: hidden;
  color: var(--mb-board-column-title-text);
  font-size: 14px;
  font-weight: 700;
  line-height: 20px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.majom-boards__column-title-input {
  width: 100%;
  min-width: 0;
  min-height: 32px;
  border: 0;
  border-radius: 4px;
  padding: 5px 8px;
  color: var(--mb-board-column-title-text);
  background: var(--surface-base);
  box-shadow: inset 0 0 0 2px var(--mb-blue);
  font: inherit;
  font-size: 16px;
  font-weight: 700;
  line-height: 20px;
}

.majom-boards__column-title-input:focus {
  outline: none;
}

.majom-boards__column-menu-button {
  color: var(--mb-muted);
  background: transparent;
  box-shadow: none;
}

.majom-boards__cards {
  display: flex;
  min-height: 0;
  flex: 0 1 auto;
  flex-direction: column;
  gap: 8px;
  overflow-y: auto;
  padding: 8px;
}

.majom-boards__card {
  position: relative;
  border-radius: 8px;
  background: var(--mb-card);
  box-shadow: var(--mb-shadow-card);
  color: var(--mb-text);
  transition: background-color 150ms ease, box-shadow 150ms ease;
  touch-action: none;
}

.majom-boards__card:hover,
.majom-boards__card:focus-within {
  background: var(--mb-card-hover);
  box-shadow:
    0 1px 2px color-mix(in srgb, var(--text-primary) 30%, transparent),
    0 0 0 2px rgba(12, 102, 228, 0.42);
}

.majom-boards__card--mirror:hover,
.majom-boards__card--mirror:focus-within {
  box-shadow:
    0 1px 2px color-mix(in srgb, var(--text-primary) 30%, transparent),
    0 0 0 2px rgba(12, 102, 228, 0.62);
}

.majom-boards__card-open {
  display: block;
  width: 100%;
  border: 0;
  border-radius: 8px;
  padding: 8px 10px;
  color: inherit;
  background: transparent;
  text-align: left;
  cursor: pointer;
  transition: padding-left 150ms ease;
}

.majom-boards__card:hover .majom-boards__card-open,
.majom-boards__card:focus-within .majom-boards__card-open,
.majom-boards__card.is-complete .majom-boards__card-open {
  padding-left: 34px;
}

.majom-boards__card-complete-toggle {
  position: absolute;
  top: 7px;
  left: 7px;
  z-index: 2;
  display: inline-flex;
  width: 24px;
  height: 24px;
  align-items: center;
  justify-content: center;
  border: 0;
  border-radius: 999px;
  padding: 0;
  color: var(--text-muted);
  background: transparent;
  opacity: 0;
  pointer-events: none;
  cursor: pointer;
  transition: opacity 120ms ease, background-color 120ms ease, color 120ms ease;
}

.majom-boards__card:hover .majom-boards__card-complete-toggle,
.majom-boards__card:focus-within .majom-boards__card-complete-toggle,
.majom-boards__card-complete-toggle:focus-visible,
.majom-boards__card-complete-toggle.is-complete {
  opacity: 1;
  pointer-events: auto;
}

.majom-boards__card-complete-toggle:hover,
.majom-boards__card-complete-toggle:focus-visible {
  background: #dcdfe4;
  color: var(--text-primary);
}

.majom-boards__card-complete-toggle.is-complete {
  color: var(--surface-base);
}

.majom-boards__card.is-dragging {
  opacity: 0.32;
}

.majom-boards__card-drag-preview {
  position: fixed;
  z-index: 360;
  pointer-events: none;
  background: var(--mb-card);
  transform: rotate(2deg);
  opacity: 0.94;
  box-shadow:
    0 12px 28px color-mix(in srgb, var(--text-primary) 28%, transparent),
    0 0 0 1px color-mix(in srgb, var(--text-primary) 8%, transparent);
}

.majom-boards__card-drag-placeholder {
  flex: 0 0 auto;
  border-radius: 8px;
  background: color-mix(in srgb, var(--text-primary) 12%, transparent);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--text-primary) 8%, transparent);
}

.majom-boards.is-card-dragging {
  cursor: grabbing;
  user-select: none;
}

.majom-boards.is-card-dragging .majom-boards__card-open {
  cursor: grabbing;
}

.majom-boards__column.is-dragging {
  opacity: 0.32;
}

.majom-boards__column-drag-preview {
  position: fixed;
  z-index: 350;
  pointer-events: none;
  transform: rotate(1deg);
  opacity: 0.96;
  box-shadow:
    0 16px 32px color-mix(in srgb, var(--text-primary) 28%, transparent),
    0 0 0 1px color-mix(in srgb, var(--text-primary) 8%, transparent);
}

.majom-boards__column-drag-placeholder {
  flex: 0 0 auto;
  border-radius: 12px;
  background: color-mix(in srgb, var(--text-primary) 16%, transparent);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--text-primary) 8%, transparent);
}

.majom-boards.is-column-dragging {
  cursor: grabbing;
  user-select: none;
}

.majom-boards__card-source-label {
  display: inline-flex;
  max-width: 100%;
  margin-bottom: 6px;
  border-radius: 4px;
  padding: 2px 6px;
  overflow: hidden;
  color: #0c66e4;
  background: #e9f2ff;
  font-size: 11px;
  font-weight: 700;
  line-height: 16px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.majom-boards__card-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-bottom: 6px;
}

.majom-boards__card-tag {
  display: block;
  width: 48px;
  max-width: 100%;
  height: 8px;
  border-radius: 4px;
  overflow: hidden;
  font-size: 0;
  line-height: 0;
}

.majom-boards__card-tag:nth-child(n + 5) {
  width: 32px;
}

.majom-boards__card-open:focus-visible,
.majom-boards__input:focus-visible,
.majom-boards__textarea:focus-visible,
.majom-boards-modal__title-input:focus-visible,
.majom-boards-modal__description:focus-visible {
  outline: 2px solid rgba(12, 102, 228, 0.36);
  outline-offset: 2px;
}

.majom-boards__card-title {
  margin: 0;
  color: var(--mb-board-card-title-text);
  font: normal 400 0.875rem/1.25rem "Atlassian Sans", ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Ubuntu, "Helvetica Neue", sans-serif;
  overflow-wrap: anywhere;
}

.majom-boards__card-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 8px;
}

.majom-boards__card-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-height: 20px;
  border-radius: 4px;
  padding: 2px 6px;
  color: var(--mb-muted);
  background: var(--surface-muted);
  font-size: 11px;
  font-weight: 700;
  line-height: 16px;
}

.majom-boards__card-badge--plain {
  padding: 2px 0;
  background: transparent;
  color: #8590a2;
}

.majom-boards__card-badge--neutral {
  color: var(--text-secondary);
  background: var(--surface-muted);
}

.majom-boards__card-badge--task {
  color: var(--text-secondary);
  background: var(--surface-muted);
}

.majom-boards__card-badge--story {
  color: #146c43;
  background: #dcfce7;
}

.majom-boards__card-badge--goal {
  color: #7e22ce;
  background: #f3e8ff;
}

.majom-boards__card-composer {
  flex-shrink: 0;
  padding: 0 8px 8px;
}

.majom-boards__card-composer-expanded {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.majom-boards__card-composer-collapsed {
  width: 100%;
  justify-content: flex-start;
  border-radius: 8px;
  color: var(--mb-muted);
}

.majom-boards__card-composer-collapsed:hover,
.majom-boards__card-composer-collapsed:focus-visible {
  color: var(--mb-text);
  background: var(--mb-list-button-hover);
}

.majom-boards__card-composer-collapsed:active {
  background: var(--mb-list-button-active);
}

.majom-boards__card-composer-textarea {
  width: 100%;
  height: 56px;
  min-height: 56px;
  max-height: 160px;
  border: 0;
  border-radius: 8px;
  padding: 8px 12px;
  resize: none;
  color: var(--mb-text);
  background: var(--mb-card);
  box-shadow: var(--mb-shadow-card);
  font: inherit;
  font-size: 16px;
  line-height: 20px;
  overflow-y: auto;
}

.majom-boards__card-composer-textarea:focus-visible {
  outline: 2px solid rgba(12, 102, 228, 0.36);
  outline-offset: 2px;
}

.majom-boards__column-composer {
  display: flex;
  height: fit-content;
  flex-direction: column;
  gap: 8px;
}

.majom-boards__column-composer--expanded {
  padding: 8px;
  background: rgba(241, 242, 244, 0.9);
}

.majom-boards__column-composer--collapsed {
  padding: 0;
  background: var(--mb-on-wallpaper-bg);
  box-shadow: none;
  backdrop-filter: blur(10px);
}

.majom-boards__column-composer-collapsed {
  width: 100%;
  min-height: 44px;
  justify-content: flex-start;
  border-radius: 8px;
  gap: 8px;
  color: var(--mb-on-wallpaper-text) !important;
  background: transparent !important;
  font-weight: 600;
}

.majom-boards__column-composer-collapsed:hover,
.majom-boards__column-composer-collapsed:focus-visible {
  color: var(--mb-on-wallpaper-text) !important;
  background: var(--mb-on-wallpaper-button-bg-hover) !important;
}

.majom-boards__column-composer-collapsed:active {
  color: var(--mb-on-wallpaper-text) !important;
  background: var(--mb-on-wallpaper-button-bg-active) !important;
}

.majom-boards__column-composer-expanded {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.majom-boards__list-composer-textarea {
  width: 100%;
  height: 32px;
  min-height: 32px;
  max-height: 120px;
  border: 0;
  border-radius: 8px;
  padding: 6px 12px;
  resize: none;
  color: var(--mb-text);
  background: var(--mb-card);
  box-shadow: var(--mb-shadow-card);
  font: inherit;
  font-size: 16px;
  font-weight: 700;
  line-height: 20px;
  overflow-y: auto;
}

.majom-boards__list-composer-textarea:focus-visible {
  outline: 2px solid rgba(12, 102, 228, 0.36);
  outline-offset: 2px;
}

.majom-boards__input,
.majom-boards__textarea {
  width: 100%;
  border: 0;
  border-radius: 8px;
  color: var(--mb-text);
  background: color-mix(in srgb, var(--surface-base) 96%, transparent);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--text-primary) 16%, transparent), 0 1px 1px color-mix(in srgb, var(--text-primary) 8%, transparent);
  font: inherit;
  font-size: 16px;
}

.majom-boards__input {
  height: 40px;
  min-height: 40px;
  padding: 8px 12px;
}

.majom-boards__textarea {
  min-height: 72px;
  resize: vertical;
  padding: 10px 12px;
  line-height: 20px;
}

.majom-boards__input::placeholder,
.majom-boards__textarea::placeholder,
.majom-boards__card-composer-textarea::placeholder,
.majom-boards__list-composer-textarea::placeholder,
.majom-boards-modal__description::placeholder,
.majom-boards-modal__title-input::placeholder {
  color: var(--mb-subtle);
}

.majom-boards__composer-actions {
  display: flex;
  align-items: center;
  gap: 6px;
}

.majom-boards__composer-cancel {
  color: var(--mb-muted);
}

.majom-boards__button,
.majom-boards__icon-button {
  border-radius: 8px;
  box-shadow: none;
}

.majom-boards__button--primary {
  background: var(--mb-blue);
  color: var(--surface-base);
}

.majom-boards__button--primary:hover {
  background: var(--mb-blue-hover);
  color: var(--surface-base);
}

.majom-boards__button--quiet {
  color: var(--mb-muted);
  background: transparent;
}

.majom-boards__button--quiet:hover,
.majom-boards__icon-button:hover {
  color: var(--mb-text);
  background: var(--mb-button-hover);
}

.majom-boards__button--danger,
.majom-boards__icon-button--danger {
  color: var(--mb-danger);
  background: transparent;
}

.majom-boards__button--danger:hover,
.majom-boards__icon-button--danger:hover {
  color: #5d1f1a;
  background: var(--mb-danger-soft);
}

.majom-boards__empty,
.majom-boards__message-wrapper {
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  padding: 24px;
}

.majom-boards__empty-content {
  max-width: 420px;
  text-align: center;
}

.majom-boards__empty-title {
  margin: 0;
  color: var(--mb-text);
  font-size: 18px;
  font-weight: 700;
  line-height: 24px;
}

.majom-boards__empty-copy,
.majom-boards__message-label {
  margin: 8px 0 0;
  color: var(--mb-muted);
  font-size: 14px;
  line-height: 22px;
}

.majom-boards-modal {
  --mb-text: var(--text-primary);
  --mb-muted: var(--text-secondary);
  --mb-subtle: var(--text-muted);
  --mb-blue: #0c66e4;
  --mb-blue-hover: #0055cc;
  --mb-danger: var(--status-danger-foreground);
  --mb-danger-soft: var(--status-danger-subtle);
  --mb-button-hover: color-mix(in srgb, var(--text-primary) 14%, transparent);
  width: min(72rem, calc(100vw - 2rem));
  max-width: min(72rem, calc(100vw - 2rem));
  border-radius: 12px;
  padding: 0;
  background: var(--surface-base);
}

.majom-boards-modal__body {
  display: flex;
  flex-direction: column;
  min-height: 0;
  gap: 0;
  padding: 0;
  overflow: hidden;
}

.majom-boards-modal__meta {
  margin: -4px 0 0;
  color: var(--mb-muted, var(--text-secondary));
  font-size: 13px;
  line-height: 18px;
}

.majom-boards-modal__field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.majom-boards-modal__label {
  color: var(--mb-muted, var(--text-secondary));
  font-size: 12px;
  font-weight: 700;
  line-height: 16px;
}

.majom-boards-modal__title-input,
.majom-boards-modal__description {
  width: 100%;
  border: 0;
  border-radius: 8px;
  color: var(--mb-text, var(--text-primary));
  background: var(--surface-hover);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--text-primary) 14%, transparent);
  font: inherit;
  font-size: 16px;
}

.majom-boards-modal__title-input {
  min-height: 44px;
  padding: 10px 12px;
  font-weight: 700;
}

.majom-boards-modal__description {
  min-height: 180px;
  resize: vertical;
  padding: 12px;
  line-height: 22px;
}

.majom-boards-modal__hint {
  margin: 0;
  color: var(--mb-subtle, var(--text-muted));
  font-size: 12px;
  line-height: 18px;
}

.majom-boards-cardback__hidden-shell-part {
  display: none !important;
}

.majom-boards-cardback {
  display: flex;
  min-height: min(720px, calc(100vh - 5rem));
  max-height: min(780px, calc(100vh - 3rem));
  flex-direction: column;
  overflow: hidden;
  color: var(--mb-text, var(--text-primary));
  background: var(--surface-base);
}

.majom-boards-cardback__topbar {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  border-bottom: 1px solid color-mix(in srgb, var(--text-primary) 14%, transparent);
  padding: 10px 12px;
  background: var(--surface-base);
}

.majom-boards-cardback__topbar-start,
.majom-boards-cardback__topbar-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.majom-boards-cardback__list-badge {
  display: inline-flex;
  max-width: 280px;
  min-height: 32px;
  align-items: center;
  gap: 6px;
  border: 0;
  border-radius: 6px;
  padding: 6px 10px;
  color: var(--mb-muted, var(--text-secondary));
  background: #dfe1e6;
  font-size: 13px;
  font-weight: 700;
  line-height: 18px;
}

.majom-boards-cardback__list-badge:hover,
.majom-boards-cardback__list-badge[aria-expanded='true'] {
  background: #cfd3da;
}

.majom-boards-cardback__source-label {
  display: inline-flex;
  max-width: min(360px, 48vw);
  border-radius: 4px;
  padding: 4px 8px;
  overflow: hidden;
  color: #0c66e4;
  background: #e9f2ff;
  font-size: 12px;
  font-weight: 700;
  line-height: 18px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.majom-boards-cardback__move-popover {
  display: flex;
  width: min(360px, calc(100vw - 24px));
  max-height: calc(100vh - 24px);
  flex-direction: column;
  overflow: hidden;
  border-radius: 8px;
  background: var(--surface-base);
  box-shadow:
    0 8px 18px color-mix(in srgb, var(--text-primary) 18%, transparent),
    0 0 0 1px color-mix(in srgb, var(--text-primary) 12%, transparent);
}

.majom-boards-cardback__move-popover-header {
  display: grid;
  min-height: 48px;
  grid-template-columns: 32px minmax(0, 1fr) 32px;
  align-items: center;
  padding: 8px;
}

.majom-boards-cardback__move-popover-title {
  grid-column: 2;
  margin: 0;
  color: var(--mb-text, var(--text-primary));
  font-size: 14px;
  font-weight: 700;
  line-height: 20px;
  text-align: center;
}

.majom-boards-cardback__move-popover-header > button {
  grid-column: 3;
}

.majom-boards-cardback__move-popover-body {
  display: flex;
  min-height: 0;
  flex: 1;
  flex-direction: column;
  overflow: hidden;
}

.majom-boards-cardback__move-popover-content {
  min-height: 0;
  overflow-y: auto;
  padding: 0 12px;
}

.majom-boards-cardback__move-tabs {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin: 0 0 14px;
  border-bottom: 1px solid color-mix(in srgb, var(--text-primary) 14%, transparent);
}

.majom-boards-cardback__move-tab {
  min-height: 36px;
  border: 0;
  border-bottom: 2px solid transparent;
  color: var(--mb-muted, var(--text-secondary));
  background: transparent;
  font: inherit;
  font-size: 14px;
  font-weight: 700;
}

.majom-boards-cardback__move-tab.is-selected {
  border-bottom-color: var(--mb-blue, #0c66e4);
  color: var(--mb-blue, #0c66e4);
}

.majom-boards-cardback__move-section-title {
  margin: 0 0 10px;
  color: var(--mb-text, var(--text-primary));
  font-size: 14px;
  font-weight: 700;
  line-height: 20px;
}

.majom-boards-cardback__move-fields {
  display: grid;
  gap: 10px;
  margin-bottom: 12px;
}

.majom-boards-cardback__move-field {
  display: grid;
  gap: 4px;
}

.majom-boards-cardback__move-label {
  color: var(--mb-muted, var(--text-secondary));
  font-size: 12px;
  font-weight: 700;
  line-height: 16px;
}

.majom-boards-cardback__move-select {
  width: 100%;
  min-height: 40px;
  border: 0;
  border-radius: 4px;
  padding: 8px 34px 8px 10px;
  color: var(--mb-text, var(--text-primary));
  background: var(--surface-base);
  box-shadow: inset 0 0 0 2px color-mix(in srgb, var(--text-primary) 14%, transparent);
  font: inherit;
  font-size: 16px;
  line-height: 20px;
}

.majom-boards-cardback__move-select:focus {
  box-shadow: inset 0 0 0 2px var(--mb-blue, #0c66e4);
  outline: none;
}

.majom-boards-cardback__move-actions {
  display: flex;
  flex-shrink: 0;
  padding: 12px;
  background: var(--surface-base);
}

.majom-boards-cardback__move-button {
  min-height: 36px;
  border-radius: 4px;
  padding: 8px 14px;
}

.majom-boards-list-actions {
  width: min(304px, calc(100vw - 24px));
  overflow: hidden;
  border-radius: 8px;
  background: var(--surface-base);
  box-shadow:
    0 8px 18px color-mix(in srgb, var(--text-primary) 18%, transparent),
    0 0 0 1px color-mix(in srgb, var(--text-primary) 12%, transparent);
}

.majom-boards-list-actions__header {
  display: grid;
  min-height: 48px;
  grid-template-columns: 32px minmax(0, 1fr) 32px;
  align-items: center;
  padding: 8px;
}

.majom-boards-list-actions__title {
  grid-column: 2;
  margin: 0;
  color: var(--mb-text, var(--text-primary));
  font-size: 14px;
  font-weight: 700;
  line-height: 20px;
  text-align: center;
}

.majom-boards-list-actions__header > button {
  grid-column: 3;
}

.majom-boards-list-actions__body {
  max-height: min(720px, calc(100vh - 96px));
  overflow-y: auto;
  padding: 0 0 8px;
}

.majom-boards-list-actions__list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.majom-boards-list-actions__item {
  margin: 0;
}

.majom-boards-list-actions__button,
.majom-boards-list-actions__section-button {
  width: 100%;
  min-height: 32px;
  justify-content: flex-start;
  border-radius: 0;
  padding: 6px 12px;
  color: var(--mb-text, var(--text-primary));
  background: transparent;
  box-shadow: none;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
}

.majom-boards-list-actions__button:hover:not(:disabled),
.majom-boards-list-actions__section-button:hover:not(:disabled) {
  background: var(--surface-muted);
}

.majom-boards-list-actions__button:disabled {
  color: var(--mb-subtle, var(--text-muted));
  opacity: 1;
}

.majom-boards-list-actions__divider {
  height: 1px;
  margin: 8px 0;
  background: color-mix(in srgb, var(--text-primary) 14%, transparent);
}

.majom-boards-list-actions__section {
  padding: 0 0 4px;
}

.majom-boards-list-actions__section-button {
  min-height: 36px;
  font-weight: 700;
}

.majom-boards-list-actions__section-button svg {
  margin-left: auto;
}

.majom-boards-list-actions__upgrade {
  margin: 4px 12px 8px;
  border-radius: 8px;
  padding: 12px;
  color: var(--mb-text, var(--text-primary));
  background: var(--surface-hover);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--text-primary) 10%, transparent);
}

.majom-boards-list-actions__upgrade-title {
  margin: 0;
  font-size: 13px;
  font-weight: 700;
  line-height: 18px;
}

.majom-boards-list-actions__upgrade-copy {
  margin: 4px 0 0;
  color: var(--mb-muted, var(--text-secondary));
  font-size: 12px;
  line-height: 18px;
}

.majom-boards-import-modal {
  width: min(1080px, calc(100vw - 24px));
  max-width: min(1080px, calc(100vw - 24px));
}

.majom-boards-import__layout {
  display: grid;
  min-height: min(560px, calc(100vh - 168px));
  grid-template-columns: minmax(0, 1fr) minmax(300px, 360px);
  gap: 16px;
  overflow: hidden;
  padding: 16px;
}

.majom-boards-import__review {
  display: flex;
  min-height: min(560px, calc(100vh - 168px));
  min-width: 0;
  flex-direction: column;
  overflow: hidden;
  padding: 16px;
}

.majom-boards-import__panel,
.majom-boards-import__side-panel,
.majom-boards-import__preview {
  display: flex;
  min-width: 0;
  min-height: 0;
  flex-direction: column;
  gap: 12px;
}

.majom-boards-import__side-panel {
  overflow-y: auto;
  padding-right: 2px;
}

.majom-boards-import__field {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 6px;
}

.majom-boards-import__source-header {
  display: flex;
  min-width: 0;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.majom-boards-import__guide {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  padding: 0;
  background: transparent;
}

.majom-boards-import__guide-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.majom-boards-import__guide-help {
  flex: 0 0 auto;
  cursor: help;
}

.majom-boards-import__guide-button {
  min-height: 32px;
  border: 1px solid color-mix(in srgb, var(--text-primary) 16%, transparent);
  border-radius: 6px;
  padding: 5px 9px;
  color: var(--mb-text, var(--text-primary));
  background: var(--surface-base);
  font: inherit;
  font-size: 12px;
  font-weight: 700;
  line-height: 16px;
  cursor: pointer;
}

.majom-boards-import__guide-button:hover:not(:disabled) {
  border-color: color-mix(in srgb, var(--text-primary) 30%, transparent);
  background: var(--surface-muted);
}

.majom-boards-import__guide-button:focus-visible {
  outline: 2px solid rgba(12, 102, 228, 0.38);
  outline-offset: 2px;
}

.majom-boards-import__label {
  color: var(--mb-muted, var(--text-secondary));
  font-size: 12px;
  font-weight: 700;
  line-height: 16px;
}

.majom-boards-import__source {
  min-height: min(470px, calc(100vh - 300px));
  overflow: auto;
  resize: vertical;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace;
  font-size: 16px;
  line-height: 22px;
}

.majom-boards-import__select {
  width: 100%;
  min-height: 40px;
  border: 0;
  border-radius: 6px;
  padding: 8px 34px 8px 10px;
  color: var(--mb-text, var(--text-primary));
  background: var(--surface-base);
  box-shadow: inset 0 0 0 2px color-mix(in srgb, var(--text-primary) 14%, transparent);
  font: inherit;
  font-size: 16px;
  line-height: 20px;
}

.majom-boards-import__select:focus {
  box-shadow: inset 0 0 0 2px var(--mb-blue, #0c66e4);
  outline: none;
}

.majom-boards-import__preview {
  position: sticky;
  top: 0;
  z-index: 1;
  max-height: min(340px, calc(100vh - 260px));
  overflow-y: auto;
  border-radius: 8px;
  padding: 0;
  background: var(--surface-base);
}

.majom-boards-import__review .majom-boards-import__preview {
  position: static;
  max-height: none;
  flex: 1 1 auto;
}

.majom-boards-import__review-header {
  margin-bottom: 14px;
}

.majom-boards-import__review-eyebrow,
.majom-boards-import__review-headline {
  margin: 0;
}

.majom-boards-import__review-eyebrow {
  color: var(--mb-muted, var(--text-secondary));
  font-size: 11px;
  font-weight: 800;
  line-height: 14px;
  text-transform: uppercase;
}

.majom-boards-import__review-headline {
  margin-top: 3px;
  color: var(--mb-text, var(--text-primary));
  font-size: 22px;
  font-weight: 800;
  line-height: 28px;
}

.majom-boards-import__preview-title {
  margin: 0;
  color: var(--mb-text, var(--text-primary));
  font-size: 14px;
  font-weight: 700;
  line-height: 20px;
}

.majom-boards-import__empty {
  margin: 0;
  color: var(--mb-muted, var(--text-secondary));
  font-size: 13px;
  line-height: 20px;
}

.majom-boards-import__plan-groups {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.majom-boards-import__plan-group {
  min-width: 0;
}

.majom-boards-import__plan-group-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
}

.majom-boards-import__plan-group-title {
  margin: 0;
  color: var(--mb-text, var(--text-primary));
  font-size: 13px;
  font-weight: 800;
  line-height: 18px;
}

.majom-boards-import__items,
.majom-boards-import__diagnostics {
  display: flex;
  flex-direction: column;
  gap: 1px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.majom-boards-import__item,
.majom-boards-import__diagnostic {
  padding: 9px 0;
  background: transparent;
}

.majom-boards-import__item {
  display: grid;
  grid-template-columns: 86px minmax(0, 1fr);
  align-items: start;
  gap: 12px;
  border-top: 1px solid color-mix(in srgb, var(--text-primary) 10%, transparent);
}

.majom-boards-import__items .majom-boards-import__item:last-child {
  border-bottom: 1px solid color-mix(in srgb, var(--text-primary) 10%, transparent);
}

.majom-boards-import__item-entity {
  width: fit-content;
  max-width: 100%;
  border-radius: 4px;
  padding: 2px 6px;
  color: var(--mb-muted, var(--text-secondary));
  background: var(--surface-muted);
  font-size: 11px;
  font-weight: 800;
  line-height: 15px;
  text-transform: uppercase;
}

.majom-boards-import__item-main,
.majom-boards-import__item-meta {
  display: block;
  min-width: 0;
  overflow-wrap: anywhere;
}

.majom-boards-import__item-main {
  color: var(--mb-text, var(--text-primary));
  font-size: 13px;
  font-weight: 700;
  line-height: 18px;
}

.majom-boards-import__item-meta {
  margin-top: 2px;
  color: var(--mb-muted, var(--text-secondary));
  font-size: 12px;
  line-height: 16px;
}

.majom-boards-import__diagnostic {
  border-radius: 6px;
  padding: 8px 10px;
  background: var(--surface-hover);
  font-size: 12px;
  line-height: 17px;
  overflow-wrap: anywhere;
}

.majom-boards-import__diagnostic--warning {
  color: #7f5f01;
  background: #fff7d6;
}

.majom-boards-import__diagnostic--error {
  color: var(--status-danger-foreground);
  background: var(--status-danger-subtle);
}

.majom-boards-import__message {
  margin: 0 0 10px;
}

.majom-boards-import__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 10px;
}

.majom-boards-import__action-button {
  min-height: 40px;
  min-width: 112px;
  border: 1px solid color-mix(in srgb, var(--text-primary) 20%, transparent);
  border-radius: 6px;
  padding: 8px 14px;
  font: inherit;
  font-size: 14px;
  font-weight: 700;
  line-height: 20px;
  cursor: pointer;
}

.majom-boards-import__action-button--secondary {
  color: var(--mb-text, var(--text-primary));
  background: var(--surface-base);
  box-shadow: 0 1px 1px color-mix(in srgb, var(--text-primary) 8%, transparent);
}

.majom-boards-import__action-button--secondary:hover:not(:disabled) {
  background: var(--surface-hover);
  border-color: color-mix(in srgb, var(--text-primary) 32%, transparent);
}

.majom-boards-import__action-button--primary {
  border-color: #0c66e4;
  color: var(--surface-base);
  background: #0c66e4;
  box-shadow: 0 1px 2px color-mix(in srgb, var(--text-primary) 18%, transparent);
}

.majom-boards-import__action-button--primary:hover:not(:disabled) {
  border-color: #0055cc;
  background: #0055cc;
}

.majom-boards-import__action-button:focus-visible {
  outline: 2px solid rgba(12, 102, 228, 0.38);
  outline-offset: 2px;
}

.majom-boards-import__action-button:disabled {
  border-color: #dcdfe4;
  color: #7e8794;
  background: var(--surface-muted);
  box-shadow: none;
  cursor: not-allowed;
}

.majom-boards-export-modal {
  width: min(820px, calc(100vw - 24px));
  max-width: min(820px, calc(100vw - 24px));
}

.majom-boards-export__content {
  display: flex;
  min-height: min(520px, calc(100vh - 168px));
  flex-direction: column;
  gap: 10px;
  padding: 16px;
}

.majom-boards-export__meta {
  margin: 0;
  color: var(--mb-muted, var(--text-secondary));
  font-size: 13px;
  font-weight: 700;
  line-height: 18px;
  overflow-wrap: anywhere;
}

.majom-boards-export__output {
  min-height: 440px;
  resize: vertical;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace;
  font-size: 16px;
  line-height: 22px;
}

.majom-boards-card-actions {
  width: min(232px, calc(100vw - 24px));
  overflow: hidden;
  border-radius: 8px;
  background: var(--surface-base);
  box-shadow:
    0 8px 18px color-mix(in srgb, var(--text-primary) 18%, transparent),
    0 0 0 1px color-mix(in srgb, var(--text-primary) 12%, transparent);
}

.majom-boards-card-actions__body {
  max-height: min(640px, calc(100vh - 96px));
  overflow-y: auto;
  padding: 8px 0;
}

.majom-boards-card-actions__list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.majom-boards-card-actions__item {
  margin: 0;
}

.majom-boards-card-actions__button {
  width: 100%;
  min-height: 34px;
  justify-content: flex-start;
  gap: 8px;
  border-radius: 0;
  padding: 7px 12px;
  color: var(--mb-text, var(--text-primary));
  background: transparent;
  box-shadow: none;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
}

.majom-boards-card-actions__button:hover:not(:disabled) {
  background: var(--surface-muted);
}

.majom-boards-card-actions__button:disabled {
  color: var(--mb-subtle, var(--text-muted));
  opacity: 1;
}

.majom-boards-card-actions__divider {
  height: 1px;
  margin: 8px 0;
  background: color-mix(in srgb, var(--text-primary) 14%, transparent);
}

.majom-boards-cardback__icon-button {
  color: var(--mb-muted, var(--text-secondary));
  background: transparent;
  box-shadow: none;
}

.majom-boards-cardback__icon-button:hover {
  color: var(--mb-text, var(--text-primary));
  background: var(--mb-button-hover);
}

.majom-boards-cardback__layout {
  display: grid;
  min-height: 0;
  flex: 1;
  grid-template-columns: minmax(0, 1fr);
  overflow: hidden;
}

.majom-boards-cardback__main {
  min-width: 0;
  overflow-y: auto;
  padding: 8px 12px 20px;
}

.majom-boards-cardback__aside {
  display: none;
  min-width: 0;
  overflow-y: auto;
  border-left: 1px solid color-mix(in srgb, var(--text-primary) 12%, transparent);
  background: var(--surface-hover);
  padding: 12px;
}

.majom-boards-cardback__section {
  display: grid;
  grid-template-columns: 32px minmax(0, 1fr);
  gap: 12px;
  padding: 12px 0;
}

.majom-boards-cardback__title-section {
  padding-top: 4px;
}

.majom-boards-cardback__section-icon {
  display: flex;
  min-height: 32px;
  align-items: flex-start;
  justify-content: center;
  padding-top: 5px;
  color: var(--mb-subtle, var(--text-muted));
}

.majom-boards-cardback__section-main {
  min-width: 0;
}

.majom-boards-cardback__section-header {
  display: flex;
  min-height: 32px;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 8px;
}

.majom-boards-cardback__section-title {
  margin: 0;
  color: var(--mb-text, var(--text-primary));
  font-size: 16px;
  font-weight: 700;
  line-height: 24px;
}

.majom-boards-cardback__section-actions {
  display: flex;
  align-items: center;
  gap: 6px;
}

.majom-boards-cardback__done-button {
  display: inline-flex;
  width: 32px;
  height: 32px;
  align-items: center;
  justify-content: center;
  border: 0;
  border-radius: 999px;
  padding: 0;
  color: var(--mb-subtle, var(--text-muted));
  background: transparent;
  box-shadow: none;
  cursor: pointer;
  transition: background-color 120ms ease, color 120ms ease;
}

.majom-boards-cardback__done-button:hover,
.majom-boards-cardback__done-button:focus-visible {
  color: var(--mb-text, var(--text-primary));
  background: #dcdfe4;
}

.majom-boards-cardback__done-button.is-complete {
  color: var(--surface-base);
}

.majom-boards__completion-mark {
  position: relative;
  display: block;
  width: 18px;
  height: 18px;
  border: 2px solid currentColor;
  border-radius: 999px;
  background: var(--surface-base);
}

.majom-boards__card-complete-toggle.is-complete .majom-boards__completion-mark,
.majom-boards-cardback__done-button.is-complete .majom-boards__completion-mark {
  border-color: #22a06b;
  background: #22a06b;
}

.majom-boards__card-complete-toggle.is-complete .majom-boards__completion-mark::after,
.majom-boards-cardback__done-button.is-complete .majom-boards__completion-mark::after {
  position: absolute;
  left: 5px;
  top: 2px;
  width: 5px;
  height: 9px;
  border: solid var(--surface-base);
  border-width: 0 2px 2px 0;
  content: '';
  transform: rotate(45deg);
}

.majom-boards-cardback__title-editor {
  box-sizing: border-box;
  width: 100%;
  min-height: 46px;
  border: 0;
  border-radius: 8px;
  padding: 8px 10px;
  resize: vertical;
  color: var(--mb-text, var(--text-primary));
  background: transparent;
  font: inherit;
  font-size: 24px;
  font-weight: 700;
  line-height: 30px;
}

.majom-boards-cardback__title-editor:focus-visible {
  background: var(--surface-base);
  box-shadow: inset 0 0 0 2px rgba(12, 102, 228, 0.55);
  outline: none;
}

.majom-boards-cardback__quick-actions {
  padding-top: 0;
}

.majom-boards-cardback__quick-action-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.majom-boards-cardback__quick-action-button {
  min-height: 36px;
  justify-content: flex-start;
  gap: 8px;
  border-radius: 8px;
  color: var(--mb-muted, var(--text-secondary));
  background: #e9ebee;
  box-shadow: none;
}

.majom-boards-cardback__quick-action-button:hover:not(:disabled) {
  color: var(--mb-text, var(--text-primary));
  background: #dfe1e6;
}

.majom-boards-cardback__quick-action-button:disabled {
  opacity: 0.72;
  cursor: not-allowed;
}

.majom-boards-cardback__labels-host:empty {
  display: none;
}

.majom-boards-cardback__labels-section {
  padding: 6px 0 12px 44px;
}

.majom-boards-cardback__labels-title {
  margin: 0 0 6px;
  color: var(--mb-muted, var(--text-secondary));
  font-size: 13px;
  font-weight: 700;
  line-height: 18px;
}

.majom-boards-cardback__labels-list {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.majom-boards-cardback__label-swatch {
  min-width: 60px;
  max-width: 180px;
  height: 32px;
  border: 0;
  border-radius: 5px;
  padding: 0 10px;
  overflow: hidden;
  box-shadow: none;
  font-size: 14px;
  font-weight: 500;
  line-height: 18px;
  text-align: left;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: pointer;
}

.majom-boards-cardback__label-swatch:hover,
.majom-boards-cardback__label-swatch:focus-visible {
  filter: brightness(0.96);
  outline: 2px solid rgba(12, 102, 228, 0.36);
  outline-offset: 2px;
}

.majom-boards-cardback__label-add-button {
  width: 32px;
  height: 32px;
  border-radius: 6px;
  color: var(--mb-muted, var(--text-secondary));
  background: var(--surface-base);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--text-primary) 18%, transparent);
}

.majom-boards-cardback__label-add-button:hover,
.majom-boards-cardback__label-add-button[aria-expanded='true'] {
  color: var(--mb-text, var(--text-primary));
  background: var(--surface-hover);
}

.majom-boards-cardback__label-picker-popover {
  width: min(304px, calc(100vw - 24px));
  overflow: hidden;
  border-radius: 8px;
  background: var(--surface-base);
  box-shadow:
    0 8px 18px color-mix(in srgb, var(--text-primary) 18%, transparent),
    0 0 0 1px color-mix(in srgb, var(--text-primary) 12%, transparent);
}

.majom-boards-cardback__entity-links-host {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.majom-boards-cardback__entity-links-message {
  margin: 0;
  color: var(--mb-muted, var(--text-secondary));
  font-size: 13px;
  line-height: 20px;
}

.majom-boards-cardback__entity-links-list,
.majom-boards-cardback__entity-link-picker-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.majom-boards-cardback__entity-link-item {
  position: relative;
  display: grid;
  grid-template-columns: 24px minmax(0, 1fr) 28px;
  align-items: center;
  gap: 8px;
  min-height: 36px;
  border-radius: 6px;
  padding: 4px 6px;
}

.majom-boards-cardback__entity-link-item:hover,
.majom-boards-cardback__entity-link-item:focus-within {
  background: var(--surface-hover);
}

.majom-boards-cardback__entity-link-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--mb-muted, var(--text-secondary));
}

.majom-boards-cardback__entity-link-content {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 1px;
}

.majom-boards-cardback__entity-link-title {
  overflow: hidden;
  color: var(--mb-text, var(--text-primary));
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.majom-boards-cardback__entity-link-meta {
  overflow: hidden;
  color: var(--mb-muted, var(--text-secondary));
  font-size: 12px;
  line-height: 16px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.majom-boards-cardback__entity-link-menu-trigger {
  width: 28px;
  height: 28px;
  color: var(--mb-subtle, var(--text-muted));
  opacity: 0;
  background: transparent;
  box-shadow: none;
}

.majom-boards-cardback__entity-link-item:hover .majom-boards-cardback__entity-link-menu-trigger,
.majom-boards-cardback__entity-link-item:focus-within .majom-boards-cardback__entity-link-menu-trigger,
.majom-boards-cardback__entity-link-menu-trigger[aria-expanded='true'] {
  opacity: 1;
}

.majom-boards-cardback__entity-link-menu-trigger:hover,
.majom-boards-cardback__entity-link-menu-trigger[aria-expanded='true'] {
  color: var(--mb-text, var(--text-primary));
  background: var(--surface-muted);
}

.majom-boards-cardback__entity-link-menu {
  width: min(232px, calc(100vw - 24px));
  overflow: hidden;
  border-radius: 8px;
  background: var(--surface-base);
  box-shadow:
    0 8px 18px color-mix(in srgb, var(--text-primary) 18%, transparent),
    0 0 0 1px color-mix(in srgb, var(--text-primary) 12%, transparent);
}

.majom-boards-cardback__entity-link-menu-list {
  margin: 0;
  padding: 6px 0;
  list-style: none;
}

.majom-boards-cardback__entity-link-menu-item {
  margin: 0;
}

.majom-boards-cardback__entity-link-menu-button {
  width: 100%;
  min-height: 34px;
  justify-content: flex-start;
  gap: 8px;
  border-radius: 0;
  color: var(--mb-text, var(--text-primary));
  background: transparent;
  box-shadow: none;
  font-size: 14px;
  font-weight: 400;
}

.majom-boards-cardback__entity-link-menu-button:hover:not(:disabled) {
  background: var(--surface-muted);
}

.majom-boards-cardback__entity-link-menu-button--danger {
  color: var(--status-danger-foreground);
}

.majom-boards-cardback__entity-link-menu-button--danger:hover:not(:disabled) {
  color: #7f1d1d;
  background: #fbeae5;
}

.majom-boards-cardback__entity-link-picker {
  display: grid;
  gap: 14px;
}

.majom-boards-cardback__entity-link-picker-field {
  display: grid;
  gap: 6px;
}

.majom-boards-cardback__entity-link-picker-input {
  width: 100%;
  font-size: 16px;
}

.majom-boards-cardback__entity-link-picker-results {
  min-height: 48px;
}

.majom-boards-cardback__entity-link-picker-button {
  display: grid;
  width: 100%;
  min-height: 44px;
  grid-template-columns: 24px minmax(0, 1fr);
  align-items: center;
  gap: 8px;
  border: 0;
  border-radius: 6px;
  padding: 6px 8px;
  color: var(--mb-text, var(--text-primary));
  background: transparent;
  text-align: left;
  cursor: pointer;
}

.majom-boards-cardback__entity-link-picker-button:hover:not(:disabled),
.majom-boards-cardback__entity-link-picker-button:focus-visible {
  background: var(--surface-muted);
  outline: none;
}

.majom-boards-cardback__entity-link-picker-button:disabled {
  color: var(--mb-subtle, var(--text-muted));
  cursor: not-allowed;
}

.majom-boards-cardback__checklist-popover {
  width: min(382px, calc(100vw - 24px));
  border-radius: 8px;
  background: var(--surface-base);
  box-shadow:
    0 8px 18px color-mix(in srgb, var(--text-primary) 18%, transparent),
    0 0 0 1px color-mix(in srgb, var(--text-primary) 12%, transparent);
}

.majom-boards-cardback__checklist-popover-header {
  display: grid;
  grid-template-columns: 32px minmax(0, 1fr) 32px;
  align-items: center;
  padding: 12px 12px 8px;
}

.majom-boards-cardback__checklist-popover-title {
  grid-column: 2;
  margin: 0;
  overflow: hidden;
  color: var(--mb-muted, var(--text-secondary));
  font-size: 14px;
  font-weight: 700;
  line-height: 20px;
  text-align: center;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.majom-boards-cardback__checklist-popover-close {
  grid-column: 3;
  width: 32px;
  height: 32px;
  color: var(--mb-subtle, var(--text-muted));
}

.majom-boards-cardback__checklist-popover-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 12px 16px 16px;
}

.majom-boards-cardback__checklist-popover-label {
  display: flex;
  flex-direction: column;
  gap: 6px;
  color: var(--mb-muted, var(--text-secondary));
  font-size: 12px;
  font-weight: 700;
  line-height: 16px;
}

.majom-boards-cardback__checklist-popover-input {
  width: 100%;
  font-size: 16px;
}

.majom-boards-cardback__checklist-popover-actions {
  display: flex;
  justify-content: flex-start;
}

.majom-boards-cardback__checklist-popover-submit {
  min-width: 94px;
  min-height: 40px;
  border-radius: 6px;
  background: #0c66e4;
  color: var(--surface-base);
  font-weight: 700;
  box-shadow: none;
}

.majom-boards-cardback__checklist-popover-submit:hover:not(:disabled) {
  background: #0055cc;
  color: var(--surface-base);
}

.majom-boards-cardback__checklists-host {
  display: flex;
  flex-direction: column;
  gap: 0;
}

.majom-boards-cardback__checklists-host[hidden] {
  display: none;
}

.majom-boards-cardback__checklists-message {
  color: var(--mb-muted, var(--text-secondary));
  font-size: 13px;
  line-height: 20px;
}

.majom-boards-cardback__checklists-list {
  display: flex;
  flex-direction: column;
  gap: 0;
}

.majom-boards-cardback__checklist {
  grid-template-columns: 24px minmax(0, 1fr);
  row-gap: 8px;
  padding-top: 12px;
  padding-bottom: 18px;
}

.majom-boards-cardback__checklist > .majom-boards-cardback__section-icon {
  color: var(--mb-text, var(--text-primary));
}

.majom-boards-cardback__checklist-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.majom-boards-cardback__checklist-title {
  margin: 0;
  overflow-wrap: anywhere;
  color: var(--mb-text, var(--text-primary));
  font-size: 14px;
  font-weight: 700;
  line-height: 20px;
}

.majom-boards-cardback__checklist-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
}

.majom-boards-cardback__checklist-action-button {
  min-height: 40px;
  border-radius: 8px;
  color: var(--mb-muted, var(--text-secondary));
  background: var(--surface-base);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--text-primary) 14%, transparent);
}

.majom-boards-cardback__checklist-action-button:hover:not(:disabled) {
  color: var(--mb-text, var(--text-primary));
  background: var(--surface-hover);
}

.majom-boards-cardback__checklist-progress-row {
  display: grid;
  grid-column: 1 / -1;
  grid-template-columns: 24px minmax(0, 1fr);
  align-items: center;
  column-gap: 12px;
}

.majom-boards-cardback__checklist-progress {
  color: var(--mb-muted, var(--text-secondary));
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
}

.majom-boards-cardback__checkitem-menu-trigger {
  position: absolute;
  right: 2px;
  width: 28px;
  height: 28px;
  color: var(--mb-subtle, var(--text-muted));
  opacity: 0;
  background: transparent;
  box-shadow: none;
}

.majom-boards-cardback__checkitem:hover .majom-boards-cardback__checkitem-menu-trigger,
.majom-boards-cardback__checkitem:focus-within .majom-boards-cardback__checkitem-menu-trigger,
.majom-boards-cardback__checkitem-menu-trigger[aria-expanded='true'] {
  opacity: 1;
}

.majom-boards-cardback__checkitem-menu-trigger:hover,
.majom-boards-cardback__checkitem-menu-trigger[aria-expanded='true'] {
  color: var(--mb-text, var(--text-primary));
  background: var(--surface-muted);
}

.majom-boards-cardback__checkitem-menu {
  width: min(220px, calc(100vw - 24px));
  overflow: hidden;
  border-radius: 8px;
  background: var(--surface-base);
  box-shadow:
    0 8px 18px color-mix(in srgb, var(--text-primary) 18%, transparent),
    0 0 0 1px color-mix(in srgb, var(--text-primary) 12%, transparent);
}

.majom-boards-cardback__checkitem-menu-list {
  margin: 0;
  padding: 6px 0;
  list-style: none;
}

.majom-boards-cardback__checkitem-menu-item {
  margin: 0;
}

.majom-boards-cardback__checkitem-menu-button {
  width: 100%;
  min-height: 34px;
  justify-content: flex-start;
  border-radius: 0;
  color: var(--mb-text, var(--text-primary));
  background: transparent;
  box-shadow: none;
  font-size: 14px;
  font-weight: 400;
}

.majom-boards-cardback__checkitem-menu-button:hover:not(:disabled) {
  color: var(--status-danger-foreground);
  background: #fbeae5;
}

.majom-boards-cardback__checklist-progress-track {
  height: 6px;
  overflow: hidden;
  border-radius: 999px;
  background: #dfe1e6;
}

.majom-boards-cardback__checklist-progress-bar {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: #30313a;
  transition: width 150ms ease;
}

.majom-boards-cardback__checkitem-list {
  display: flex;
  grid-column: 1 / -1;
  flex-direction: column;
  gap: 4px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.majom-boards-cardback__checkitem {
  display: grid;
  position: relative;
  grid-template-columns: 24px minmax(0, 1fr);
  align-items: center;
  column-gap: 12px;
  min-height: 32px;
}

.majom-boards-cardback__checkitem-checkbox {
  width: 24px;
  height: 32px;
}

.majom-boards-cardback__checkitem-title {
  display: block;
  width: 100%;
  min-width: 0;
  min-height: 32px;
  border: 0;
  border-radius: 6px;
  padding: 6px 38px 6px 8px;
  overflow-wrap: anywhere;
  color: var(--mb-text, var(--text-primary));
  background: transparent;
  font-size: 14px;
  line-height: 20px;
  text-align: left;
  cursor: text;
}

.majom-boards-cardback__checkitem-title:hover,
.majom-boards-cardback__checkitem-title:focus-visible {
  background: var(--surface-muted);
  outline: none;
}

.majom-boards-cardback__checkitem-title.is-complete {
  color: var(--mb-subtle, var(--text-muted));
  text-decoration: line-through;
}

.majom-boards-cardback__checkitem-title-input {
  width: 100%;
  min-width: 0;
  min-height: 32px;
  border: 0;
  border-radius: 6px;
  padding: 6px 38px 6px 8px;
  color: var(--mb-text, var(--text-primary));
  background: var(--surface-base);
  box-shadow: inset 0 0 0 2px var(--mb-blue, #0c66e4);
  font: inherit;
  font-size: 16px;
  line-height: 20px;
}

.majom-boards-cardback__checkitem-title-input:focus {
  outline: none;
}

.majom-boards-cardback__checkitem-collapsed-composer {
  grid-column: 2;
  align-self: flex-start;
  justify-self: start;
  min-height: 40px;
  border-radius: 8px;
  color: var(--mb-muted, var(--text-secondary));
  background: var(--surface-base);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--text-primary) 14%, transparent);
}

.majom-boards-cardback__checkitem-composer {
  display: flex;
  grid-column: 2;
  flex-direction: column;
  gap: 8px;
}

.majom-boards-cardback__checkitem-composer-input {
  width: 100%;
  min-height: 40px;
  border: 0;
  border-radius: 8px;
  padding: 8px 12px;
  color: var(--mb-text, var(--text-primary));
  background: var(--surface-base);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--text-primary) 34%, transparent);
  font: inherit;
  min-width: 0;
  font-size: 16px;
  line-height: 20px;
}

.majom-boards-cardback__checkitem-composer-input:focus-visible {
  outline: 2px solid rgba(12, 102, 228, 0.36);
  outline-offset: 2px;
}

.majom-boards-cardback__checkitem-composer-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.majom-boards-cardback__checkitem-composer-primary-actions,
.majom-boards-cardback__checkitem-composer-meta-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.majom-boards-cardback__checkitem-meta-button {
  gap: 6px;
  color: var(--mb-muted, var(--text-secondary));
  background: transparent;
  box-shadow: none;
}

.majom-boards-cardback__description-editor {
  width: 100%;
  min-height: 180px;
  border: 0;
  border-radius: 8px;
  padding: 12px;
  resize: vertical;
  color: var(--mb-text, var(--text-primary));
  background: var(--surface-base);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--text-primary) 14%, transparent);
  font: inherit;
  font-size: 16px;
  line-height: 22px;
}

.majom-boards-cardback__placeholder-panel {
  border-radius: 8px;
  padding: 14px 16px;
  color: var(--mb-muted, var(--text-secondary));
  background: var(--surface-base);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--text-primary) 8%, transparent);
  font-size: 13px;
  line-height: 20px;
}

.majom-boards-cardback__editor-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-top: 12px;
}

.majom-boards-cardback__activity-input {
  width: 100%;
  min-height: 40px;
  justify-content: flex-start;
  color: var(--mb-muted, var(--text-secondary));
  background: var(--surface-base);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--text-primary) 12%, transparent);
}

.majom-boards-cardback__activity-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin: 16px 0 0;
  padding: 0;
  list-style: none;
}

.majom-boards-cardback__activity-item {
  display: grid;
  grid-template-columns: 32px minmax(0, 1fr);
  gap: 10px;
  color: var(--mb-muted, var(--text-secondary));
  font-size: 13px;
  line-height: 20px;
}

.majom-boards-cardback__avatar {
  display: inline-flex;
  width: 32px;
  height: 32px;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  color: var(--surface-base);
  background: var(--text-secondary);
  font-size: 12px;
  font-weight: 700;
}

.majom-boards-cardback__description-editor:focus-visible {
  outline: 2px solid rgba(12, 102, 228, 0.36);
  outline-offset: 2px;
}

.majom-boards-quick-editor-overlay {
  position: fixed;
  inset: 0;
  z-index: 280;
  background: color-mix(in srgb, var(--text-primary) 52%, transparent);
}

.majom-boards-quick-editor {
  position: fixed;
}

.majom-boards-quick-editor [role="dialog"] {
  position: relative;
  width: 256px;
}

.majom-boards-quick-editor__form {
  display: flex;
  width: 256px;
  flex-direction: column;
  gap: 8px;
}

.majom-boards-quick-editor__card {
  width: 256px;
  overflow: hidden;
  border-radius: 8px;
  background: var(--surface-base);
  box-shadow:
    0 8px 18px color-mix(in srgb, var(--text-primary) 22%, transparent),
    0 1px 1px color-mix(in srgb, var(--text-primary) 20%, transparent),
    0 0 0 1px color-mix(in srgb, var(--text-primary) 8%, transparent);
}

.majom-boards-quick-editor__card--mirror {
  box-shadow:
    0 8px 18px color-mix(in srgb, var(--text-primary) 22%, transparent),
    0 1px 1px color-mix(in srgb, var(--text-primary) 20%, transparent),
    0 0 0 2px rgba(12, 102, 228, 0.46);
}

.majom-boards-quick-editor__card-inner {
  padding: 10px 12px;
}

.majom-boards-quick-editor__title {
  width: 100%;
  min-height: 56px;
  border: 0;
  border-radius: 6px;
  padding: 0;
  resize: vertical;
  color: var(--mb-text, var(--text-primary));
  background: transparent;
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
}

.majom-boards-quick-editor__title:focus-visible {
  background: var(--surface-base);
  box-shadow: inset 0 0 0 2px rgba(12, 102, 228, 0.55);
  outline: none;
}

.majom-boards-quick-editor__save {
  width: fit-content;
  min-width: 64px;
  min-height: 32px;
  border-radius: 6px;
  padding: 6px 12px;
  font-size: 14px;
  line-height: 20px;
}

.majom-boards-quick-editor__actions {
  position: absolute;
  top: 0;
  left: calc(100% + 8px);
  max-height: calc(100vh - 24px);
  overflow-y: auto;
}

.majom-boards-quick-editor__buttons {
  display: flex;
  width: max-content;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.majom-boards-quick-editor__button {
  min-height: 32px;
  justify-content: flex-start;
  gap: 6px;
  border-radius: 4px;
  padding: 6px 10px;
  color: var(--text-primary);
  background: var(--surface-hover);
  box-shadow:
    0 2px 6px color-mix(in srgb, var(--text-primary) 24%, transparent),
    0 0 0 1px color-mix(in srgb, var(--text-primary) 12%, transparent);
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
}

.majom-boards-quick-editor__button:hover:not(:disabled) {
  color: var(--text-primary);
  background: var(--surface-base);
}

.majom-boards-quick-editor__button:disabled {
  color: var(--text-primary);
  opacity: 1;
}

.majom-boards-quick-editor__danger-item {
  margin-top: 4px;
}

.majom-boards-quick-editor__button--danger {
  color: var(--status-danger-foreground);
  background: #fff7f6;
  box-shadow:
    0 2px 6px color-mix(in srgb, var(--text-primary) 18%, transparent),
    0 0 0 1px rgba(174, 46, 36, 0.18);
}

.majom-boards-quick-editor__button--danger:hover:not(:disabled) {
  color: #5d1f1a;
  background: var(--status-danger-subtle);
}

.majom-boards-quick-editor__new-badge {
  margin-left: 6px;
  border-radius: 4px;
  padding: 1px 5px;
  color: #5d1f80;
  background: #e9d1ff;
  font-size: 11px;
  font-weight: 800;
  line-height: 14px;
}

@media (max-width: 640px) {
  .majom-boards-import__layout {
    min-height: 0;
    grid-template-columns: minmax(0, 1fr);
  }

  .majom-boards-import__source {
    min-height: 260px;
  }

  .majom-boards-export__content {
    min-height: 0;
  }

  .majom-boards-export__output {
    min-height: 300px;
  }

  .majom-boards-import__item {
    grid-template-columns: minmax(0, 1fr);
    gap: 6px;
  }

  .majom-boards-quick-editor [role="dialog"] {
    width: min(256px, calc(100vw - 24px));
  }

  .majom-boards-quick-editor__form,
  .majom-boards-quick-editor__card {
    width: 100%;
  }

  .majom-boards-quick-editor__actions {
    top: calc(100% + 8px);
    left: 0;
    max-height: calc(100vh - 220px);
  }
}

@media (min-width: 768px) {
  .majom-boards__header {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }

  .majom-boards__title-block {
    flex-direction: row;
    align-items: center;
    gap: 12px;
  }

  .majom-boards__header-actions {
    flex-direction: row;
    align-items: center;
    flex-wrap: nowrap;
  }

  .majom-boards__input,
  .majom-boards__textarea,
  .majom-boards__card-composer-textarea,
  .majom-boards__list-composer-textarea,
  .majom-boards-modal__title-input,
  .majom-boards-modal__description,
  .majom-boards-import__source,
  .majom-boards-import__select,
  .majom-boards-export__output {
    font-size: 14px;
  }

  .majom-boards-cardback__layout {
    grid-template-columns: minmax(0, 1fr) 320px;
  }

  .majom-boards-cardback__main {
    padding: 8px 20px 24px;
  }

  .majom-boards-cardback__aside {
    display: block;
  }

  .majom-boards-cardback__title-editor,
  .majom-boards-cardback__description-editor {
    font-size: 14px;
  }

  .majom-boards-cardback__title-editor {
    font-size: 24px;
  }
}
`;

export function installBoardsViewStyles(): void {
  if (typeof document === 'undefined') return;
  if (document.getElementById(STYLE_ELEMENT_ID)) return;
  const style = document.createElement('style');
  style.id = STYLE_ELEMENT_ID;
  style.textContent = BOARDS_VIEW_CSS;
  document.head.appendChild(style);
}
