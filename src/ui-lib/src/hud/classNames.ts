export const HUD_SURFACE_CLASS =
  'rounded-xl border border-border bg-card shadow-[var(--shadow-surface)]';

export const HUD_SURFACE_ELEVATED_CLASS =
  'rounded-xl border border-border bg-elevated shadow-[var(--shadow-elevated)]';

export const HUD_BUTTON_BASE_CLASS =
  'inline-flex items-center justify-center gap-2 rounded-lg border border-transparent text-sm font-medium leading-5 transition-[background-color,color,border-color,box-shadow] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring disabled:cursor-not-allowed disabled:border-border disabled:bg-surface-muted disabled:text-muted-foreground disabled:shadow-none';

export const HUD_TEXT_BUTTON_SECONDARY_CLASS =
  'inline-flex items-center justify-center truncate rounded-lg bg-transparent text-sm font-medium text-primary-emphasis transition-[background-color,color,box-shadow] duration-150 ease-out hover:bg-primary-subtle hover:text-primary-emphasis active:bg-primary-subtle-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring disabled:cursor-not-allowed disabled:bg-transparent disabled:text-muted-foreground';

export const HUD_TEXT_BUTTON_TERTIARY_CLASS =
  'inline-flex items-center justify-center truncate rounded-lg bg-transparent text-sm font-medium text-secondary-foreground transition-[background-color,color,box-shadow] duration-150 ease-out hover:bg-surface-muted hover:text-secondary-foreground active:bg-surface-active focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring disabled:cursor-not-allowed disabled:bg-transparent disabled:text-muted-foreground';

export const HUD_TEXT_BUTTON_DANGER_CLASS =
  'inline-flex items-center justify-center truncate rounded-lg bg-transparent text-sm font-medium text-destructive-emphasis transition-[background-color,color,box-shadow] duration-150 ease-out hover:bg-destructive-subtle hover:text-destructive-emphasis active:bg-destructive-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-destructive-border disabled:cursor-not-allowed disabled:bg-transparent disabled:text-muted-foreground';

export const HUD_ICON_BUTTON_SECONDARY_CLASS =
  'inline-flex shrink-0 items-center justify-center rounded-lg p-0 text-[15px] font-medium leading-none text-primary-emphasis transition-[background-color,color,box-shadow] duration-150 ease-out hover:bg-primary-subtle hover:text-primary-emphasis active:bg-primary-subtle-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring disabled:cursor-not-allowed disabled:bg-transparent disabled:text-muted-foreground';

export const HUD_ICON_BUTTON_TERTIARY_CLASS =
  'inline-flex shrink-0 items-center justify-center rounded-lg p-0 text-[15px] font-medium leading-none text-secondary-foreground transition-[background-color,color,box-shadow] duration-150 ease-out hover:bg-surface-muted hover:text-secondary-foreground active:bg-surface-active focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring disabled:cursor-not-allowed disabled:bg-transparent disabled:text-muted-foreground';

export const HUD_ICON_BUTTON_DANGER_CLASS =
  'inline-flex shrink-0 items-center justify-center rounded-lg p-0 text-[15px] font-medium leading-none text-destructive-emphasis transition-[background-color,color,box-shadow] duration-150 ease-out hover:bg-destructive-subtle hover:text-destructive-emphasis active:bg-destructive-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-destructive-border disabled:cursor-not-allowed disabled:bg-transparent disabled:text-muted-foreground';

export const HUD_ICON_BUTTON_SIZE_SM_CLASS = 'h-8 w-8';
export const HUD_ICON_BUTTON_SIZE_MD_CLASS = 'h-9 w-9';
export const HUD_ICON_BUTTON_SIZE_LG_CLASS = 'h-11 w-11';

export const HUD_PRIMARY_BUTTON_CLASS =
  'inline-flex items-center justify-center rounded-lg border border-transparent bg-primary px-4 text-sm font-medium leading-5 text-primary-foreground shadow-[var(--shadow-control)] transition-[background-color,color,border-color,box-shadow] duration-150 ease-out hover:bg-primary-hover active:bg-primary-active focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring disabled:cursor-not-allowed disabled:border-border disabled:bg-surface-muted disabled:text-muted-foreground disabled:shadow-none';

export const HUD_DESTRUCTIVE_BUTTON_CLASS =
  'inline-flex items-center justify-center rounded-lg border border-transparent bg-destructive px-4 text-sm font-medium leading-5 text-destructive-foreground shadow-[var(--shadow-control)] transition-[background-color,color,border-color,box-shadow] duration-150 ease-out hover:bg-destructive-hover active:bg-destructive-active focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-destructive-border disabled:cursor-not-allowed disabled:border-border disabled:bg-surface-muted disabled:text-muted-foreground disabled:shadow-none';

export const HUD_DROPDOWN_CLASS = `${HUD_SURFACE_ELEVATED_CLASS} overflow-hidden`;

export const HUD_SELECTION_TRIGGER_CLASS =
  'flex w-full items-center gap-3 rounded-xl border border-border bg-card text-left transition-[background-color,border-color,color,box-shadow] duration-150 ease-out hover:border-strong-border hover:bg-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring';

export const HUD_SELECTION_TRIGGER_SM_CLASS = 'min-h-[40px] px-3 py-2 text-sm';

export const HUD_SELECTION_TRIGGER_MD_CLASS =
  'min-h-[48px] px-3.5 py-3 text-sm';

export const HUD_SELECTION_PANEL_CLASS =
  'overflow-hidden rounded-xl border border-border bg-elevated shadow-[var(--shadow-elevated)]';

export const HUD_SELECTION_PANEL_HEADER_CLASS = 'border-b border-border p-2';

export const HUD_SELECTION_PANEL_LIST_CLASS = 'max-h-72 overflow-y-auto py-1';

export const HUD_SELECTION_ROW_BASE_CLASS =
  'flex w-full items-center justify-between px-3.5 py-3 text-left text-sm leading-5 transition-[background-color,color,box-shadow] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset';

export const HUD_SELECTION_ROW_DEFAULT_CLASS =
  'font-normal text-secondary-foreground hover:bg-surface-hover hover:text-foreground active:bg-surface-muted';

export const HUD_SELECTION_ROW_SELECTED_CLASS =
  'bg-primary-subtle font-medium text-foreground';

export const HUD_SELECTION_STATE_ROW_CLASS =
  'px-3.5 py-4 text-sm text-muted-foreground';

export const HUD_SELECTION_STATE_ROW_ERROR_CLASS =
  'px-3.5 py-4 text-sm text-destructive-emphasis';

export const HUD_DIVIDER_BASE_CLASS = 'border-t';
export const HUD_DIVIDER_DEFAULT_TONE_CLASS = 'border-border';
export const HUD_DIVIDER_SOFT_TONE_CLASS = 'border-border/60';
export const HUD_DIVIDER_INSET_CLASS = 'mx-2';
export const HUD_DIVIDER_SPACED_CLASS = 'my-1';

export const HUD_MENU_ITEM_BASE_CLASS =
  'flex w-full items-center justify-between px-3.5 py-3 text-left text-sm leading-5 transition-[background-color,color,box-shadow] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset';

export const HUD_MENU_ITEM_DEFAULT_CLASS =
  'font-normal text-secondary-foreground hover:bg-surface-hover hover:text-foreground active:bg-surface-muted';

export const HUD_MENU_ITEM_EMPHASIS_CLASS =
  'font-medium text-secondary-foreground hover:bg-surface-hover hover:text-foreground active:bg-surface-muted';

export const HUD_MENU_ITEM_SELECTED_CLASS =
  'bg-primary-subtle font-medium text-foreground';

export const HUD_MENU_ITEM_ACCENT_CREATE_CLASS =
  'font-medium text-primary-emphasis hover:bg-primary-subtle hover:text-primary-emphasis active:bg-primary-subtle-hover';

export const HUD_MENU_ITEM_DANGER_CLASS =
  'font-medium text-destructive-emphasis hover:bg-destructive-subtle hover:text-destructive-emphasis active:bg-destructive-subtle';

export const HUD_MENU_ITEM_DISABLED_CLASS =
  'cursor-not-allowed text-muted-foreground hover:bg-transparent hover:text-muted-foreground';
export const HUD_MENU_ITEM_HINT_TRIGGER_CLASS =
  'inline-flex shrink-0 cursor-help items-center justify-center text-muted-foreground transition-colors hover:text-muted-foreground';
export const HUD_DISCLOSURE_ROW_BASE_CLASS =
  'flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-3 text-left transition-[background-color,color,box-shadow] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset disabled:cursor-not-allowed disabled:bg-surface-muted disabled:text-muted-foreground disabled:shadow-none';
export const HUD_DISCLOSURE_ROW_DEFAULT_CLASS =
  'bg-card text-secondary-foreground hover:bg-surface-hover hover:text-foreground active:bg-surface-muted';
export const HUD_DISCLOSURE_ROW_DEFAULT_EXPANDED_CLASS =
  'bg-primary-subtle text-foreground';
export const HUD_DISCLOSURE_ROW_DANGER_CLASS =
  'bg-card text-destructive-emphasis hover:bg-destructive-subtle hover:text-destructive-emphasis active:bg-destructive-subtle';
export const HUD_DISCLOSURE_ROW_DANGER_EXPANDED_CLASS =
  'bg-destructive-subtle text-destructive-emphasis';
export const HUD_MENU_ICON_ROW_CLASS = 'flex w-full items-stretch';
export const HUD_MENU_CONTROL_ROW_CLASS = 'w-full px-3.5 py-3';
export const HUD_MENU_CONTROL_ITEM_CLASS =
  'flex w-full items-center justify-between gap-3 px-3.5 py-3 text-left text-sm leading-5 transition-[background-color,color,box-shadow] duration-150 ease-out';
export const HUD_MENU_PREFERENCE_GROUP_CLASS = 'w-full';
export const HUD_MENU_PREFERENCE_GROUP_SUMMARY_CLASS =
  'flex w-full items-center gap-3 px-3.5 py-3 text-left transition-[background-color,color,box-shadow] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset';
export const HUD_MENU_PREFERENCE_GROUP_SUMMARY_DEFAULT_CLASS =
  'text-secondary-foreground hover:bg-surface-hover hover:text-foreground active:bg-surface-muted';
export const HUD_MENU_PREFERENCE_GROUP_SUMMARY_EXPANDED_CLASS =
  'bg-primary-subtle text-foreground hover:bg-primary-subtle active:bg-primary-subtle-hover';
export const HUD_MENU_PREFERENCE_GROUP_SUMMARY_DISABLED_CLASS =
  'cursor-not-allowed text-muted-foreground hover:bg-transparent hover:text-muted-foreground';
export const HUD_MENU_PREFERENCE_GROUP_BODY_CLASS = 'px-3.5 pb-2 pt-0';
export const HUD_MENU_PREFERENCE_GROUP_BODY_INSET_SM_CLASS = 'pl-7';
export const HUD_MENU_PREFERENCE_GROUP_BODY_INSET_MD_CLASS = 'pl-9';
export const HUD_MENU_PREFERENCE_GROUP_BODY_DENSITY_DEFAULT_CLASS =
  'space-y-1.5';
export const HUD_MENU_PREFERENCE_GROUP_BODY_DENSITY_COMPACT_CLASS = 'space-y-1';
export const HUD_MENU_ICON_BUTTON_BASE_CLASS =
  'flex min-w-0 flex-1 items-center justify-center px-0 py-3 text-sm transition-[background-color,color,box-shadow] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset disabled:cursor-not-allowed';
export const HUD_MENU_ICON_BUTTON_DEFAULT_CLASS =
  'text-secondary-foreground hover:bg-surface-hover hover:text-secondary-foreground active:bg-surface-muted';
export const HUD_MENU_ICON_BUTTON_WARNING_CLASS =
  'font-medium text-warning-emphasis hover:bg-warning-subtle hover:text-warning-emphasis active:bg-warning-subtle';
export const HUD_MENU_ICON_BUTTON_DANGER_CLASS =
  'font-medium text-destructive-emphasis hover:bg-destructive-subtle hover:text-destructive-emphasis active:bg-destructive-subtle';

export const HUD_MENU_HEADER_CLASS = 'px-4 pb-3 pt-3';
export const HUD_MENU_HEADER_TITLE_CLASS =
  'text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground';
export const HUD_MENU_HEADER_SUBTITLE_CLASS =
  'mt-1 text-sm leading-5 text-secondary-foreground';
export const HUD_SUBMENU_PANEL_CLASS = 'fixed hidden z-40';
export const HUD_SUBMENU_TRIGGER_OPEN_CLASS =
  'bg-primary-subtle text-secondary-foreground';

export const HUD_PAGE_EYEBROW_CLASS =
  'mb-2 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground';

export const HUD_PAGE_TITLE_CLASS =
  'text-[30px] font-semibold leading-none tracking-tight text-foreground';

export const HUD_FIELD_CLASS = 'mb-4 space-y-1.5';
export const HUD_FIELD_LABEL_BASE_CLASS =
  'block text-[12px] font-semibold leading-[1.4] tracking-[0.005em]';
export const HUD_FIELD_LABEL_DEFAULT_CLASS = 'text-secondary-foreground';
export const HUD_FIELD_LABEL_MUTED_CLASS = 'text-secondary-foreground';
export const HUD_FIELD_LABEL_ERROR_CLASS = 'text-destructive-emphasis';
export const HUD_FIELD_LABEL_DISABLED_CLASS = 'text-muted-foreground';
export const HUD_FIELD_REQUIRED_MARK_CLASS = 'ml-1 text-destructive-emphasis';
export const HUD_FIELD_HINT_CLASS =
  'text-[12px] leading-[1.4] text-muted-foreground';
export const HUD_FIELD_ERROR_CLASS =
  'text-[12px] font-medium leading-[1.4] text-destructive-emphasis';

// Backward-compatible alias.
export const HUD_FIELD_LABEL_CLASS = `${HUD_FIELD_LABEL_BASE_CLASS} ${HUD_FIELD_LABEL_DEFAULT_CLASS}`;

export const HUD_INPUT_BASE_CLASS =
  'w-full outline-none transition-[background-color,border-color,color,box-shadow] duration-150 ease-out focus-visible:outline-none disabled:cursor-not-allowed disabled:border-border disabled:bg-surface-muted disabled:text-muted-foreground aria-[invalid=true]:border-destructive-border aria-[invalid=true]:bg-destructive-subtle aria-[invalid=true]:ring-destructive-border';

export const HUD_INPUT_DEFAULT_CLASS =
  'h-12 rounded-xl border border-border bg-card px-3.5 text-base leading-6 text-foreground placeholder:text-muted-foreground shadow-[var(--shadow-inset-highlight)] hover:border-strong-border hover:bg-surface-hover focus-visible:border-ring focus-visible:bg-card focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring md:text-sm';

export const HUD_INPUT_INLINE_CLASS =
  'h-[34px] rounded-lg border border-ring bg-primary-subtle px-3 text-base font-medium leading-5 text-primary-emphasis placeholder:text-primary-emphasis shadow-[var(--shadow-inset-highlight)] hover:border-ring focus-visible:border-ring focus-visible:bg-card focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring md:text-sm';

export const HUD_TEXTAREA_BASE_CLASS =
  'w-full min-h-[88px] resize-y outline-none transition-[background-color,border-color,color,box-shadow] duration-150 ease-out focus-visible:outline-none disabled:cursor-not-allowed disabled:border-border disabled:bg-surface-muted disabled:text-muted-foreground aria-[invalid=true]:border-destructive-border aria-[invalid=true]:bg-destructive-subtle aria-[invalid=true]:ring-destructive-border';

export const HUD_TEXTAREA_DEFAULT_CLASS =
  'rounded-xl border border-border bg-card px-3.5 py-3 text-base leading-6 text-foreground placeholder:text-muted-foreground shadow-[var(--shadow-inset-highlight)] hover:border-strong-border hover:bg-surface-hover focus-visible:border-ring focus-visible:bg-card focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring md:text-sm';

export const HUD_TEXTAREA_INLINE_CLASS =
  'rounded-lg border border-ring bg-primary-subtle px-3 py-2 text-base font-medium leading-5 text-primary-emphasis placeholder:text-primary-emphasis hover:border-ring focus-visible:border-ring focus-visible:bg-card focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring md:text-sm';

export const HUD_SELECT_BASE_CLASS =
  'w-full cursor-pointer outline-none transition-[background-color,border-color,color,box-shadow] duration-150 ease-out focus-visible:outline-none disabled:cursor-not-allowed disabled:border-border disabled:bg-surface-muted disabled:text-muted-foreground aria-[invalid=true]:border-destructive-border aria-[invalid=true]:bg-destructive-subtle aria-[invalid=true]:ring-destructive-border';

export const HUD_SELECT_DEFAULT_CLASS =
  'h-12 rounded-xl border border-border bg-card px-3.5 text-base leading-6 text-foreground hover:border-strong-border focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring md:text-sm';

export const HUD_SELECT_INLINE_CLASS =
  'h-[34px] rounded-lg border border-ring bg-primary-subtle px-3 text-base font-medium leading-5 text-primary-emphasis hover:border-ring focus-visible:border-ring focus-visible:bg-card focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring md:text-sm';

export const HUD_SEGMENTED_CONTROL_CLASS =
  'inline-flex items-center gap-1 rounded-lg border border-border bg-card p-1';

export const HUD_SEGMENTED_CONTROL_BARE_CLASS =
  'inline-flex items-center gap-1 rounded-lg border-transparent bg-transparent p-0';

export const HUD_SEGMENTED_ITEM_CLASS =
  'inline-flex items-center justify-center rounded-md px-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring';

export const HUD_SEGMENTED_ITEM_SM_CLASS = 'h-7 min-w-7 text-xs';
export const HUD_SEGMENTED_ITEM_MD_CLASS = 'h-8 min-w-8 text-sm';
export const HUD_SEGMENTED_ITEM_BARE_SM_CLASS = 'h-8 min-w-8 text-xs';

export const HUD_SEGMENTED_ITEM_ACTIVE_CLASS =
  'bg-primary-subtle text-primary-emphasis';

export const HUD_SEGMENTED_ITEM_INACTIVE_CLASS =
  'text-secondary-foreground hover:bg-surface-hover hover:text-secondary-foreground';

export const HUD_SEGMENTED_ITEM_DISABLED_CLASS =
  'cursor-not-allowed text-muted-foreground hover:bg-transparent hover:text-muted-foreground';

export const HUD_SELECTION_CHIP_BASE_CLASS =
  'inline-flex items-center justify-center rounded-lg transition-[background-color,color,box-shadow] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring disabled:cursor-not-allowed disabled:text-muted-foreground';

export const HUD_SELECTION_CHIP_DEFAULT_CLASS = 'h-10 px-3 text-sm font-medium';

export const HUD_SELECTION_CHIP_COMPACT_CLASS =
  'h-9 px-2 text-[11px] font-semibold';

export const HUD_SELECTION_CHIP_SELECTED_CLASS =
  'data-[selected=true]:bg-primary-subtle data-[selected=true]:text-primary-emphasis data-[selected=true]:hover:bg-primary-subtle-hover';

export const HUD_SELECTION_CHIP_UNSELECTED_CLASS =
  'bg-transparent text-muted-foreground hover:bg-surface-muted hover:text-secondary-foreground';

// Backward-compatible aliases.
export const HUD_SOFT_TEXT_BUTTON_CLASS = HUD_TEXT_BUTTON_SECONDARY_CLASS;
export const HUD_SOFT_ICON_BUTTON_CLASS = HUD_ICON_BUTTON_SECONDARY_CLASS;
export const HUD_DROPDOWN_ITEM_CLASS = HUD_MENU_ITEM_BASE_CLASS;
export const HUD_DROPDOWN_ITEM_DEFAULT_CLASS = HUD_MENU_ITEM_DEFAULT_CLASS;
export const HUD_DROPDOWN_ITEM_ACTIVE_CLASS = HUD_MENU_ITEM_SELECTED_CLASS;
export const HUD_INLINE_INPUT_CLASS = `${HUD_INPUT_BASE_CLASS} ${HUD_INPUT_INLINE_CLASS}`;

// Prefix-free aliases
export const SURFACE_CLASS = HUD_SURFACE_CLASS;
export const SURFACE_ELEVATED_CLASS = HUD_SURFACE_ELEVATED_CLASS;
export const BUTTON_BASE_CLASS = HUD_BUTTON_BASE_CLASS;
export const TEXT_BUTTON_SECONDARY_CLASS = HUD_TEXT_BUTTON_SECONDARY_CLASS;
export const TEXT_BUTTON_TERTIARY_CLASS = HUD_TEXT_BUTTON_TERTIARY_CLASS;
export const TEXT_BUTTON_DANGER_CLASS = HUD_TEXT_BUTTON_DANGER_CLASS;
export const ICON_BUTTON_SECONDARY_CLASS = HUD_ICON_BUTTON_SECONDARY_CLASS;
export const ICON_BUTTON_TERTIARY_CLASS = HUD_ICON_BUTTON_TERTIARY_CLASS;
export const ICON_BUTTON_DANGER_CLASS = HUD_ICON_BUTTON_DANGER_CLASS;
export const ICON_BUTTON_SIZE_SM_CLASS = HUD_ICON_BUTTON_SIZE_SM_CLASS;
export const ICON_BUTTON_SIZE_MD_CLASS = HUD_ICON_BUTTON_SIZE_MD_CLASS;
export const ICON_BUTTON_SIZE_LG_CLASS = HUD_ICON_BUTTON_SIZE_LG_CLASS;
export const PRIMARY_BUTTON_CLASS = HUD_PRIMARY_BUTTON_CLASS;
export const DESTRUCTIVE_BUTTON_CLASS = HUD_DESTRUCTIVE_BUTTON_CLASS;
export const DROPDOWN_CLASS = HUD_DROPDOWN_CLASS;
export const DIVIDER_BASE_CLASS = HUD_DIVIDER_BASE_CLASS;
export const DIVIDER_DEFAULT_TONE_CLASS = HUD_DIVIDER_DEFAULT_TONE_CLASS;
export const DIVIDER_SOFT_TONE_CLASS = HUD_DIVIDER_SOFT_TONE_CLASS;
export const DIVIDER_INSET_CLASS = HUD_DIVIDER_INSET_CLASS;
export const DIVIDER_SPACED_CLASS = HUD_DIVIDER_SPACED_CLASS;
export const MENU_ITEM_BASE_CLASS = HUD_MENU_ITEM_BASE_CLASS;
export const MENU_ITEM_DEFAULT_CLASS = HUD_MENU_ITEM_DEFAULT_CLASS;
export const MENU_ITEM_EMPHASIS_CLASS = HUD_MENU_ITEM_EMPHASIS_CLASS;
export const MENU_ITEM_SELECTED_CLASS = HUD_MENU_ITEM_SELECTED_CLASS;
export const MENU_ITEM_ACCENT_CREATE_CLASS = HUD_MENU_ITEM_ACCENT_CREATE_CLASS;
export const MENU_ITEM_DANGER_CLASS = HUD_MENU_ITEM_DANGER_CLASS;
export const MENU_ITEM_DISABLED_CLASS = HUD_MENU_ITEM_DISABLED_CLASS;
export const MENU_ITEM_HINT_TRIGGER_CLASS = HUD_MENU_ITEM_HINT_TRIGGER_CLASS;
export const MENU_ICON_ROW_CLASS = HUD_MENU_ICON_ROW_CLASS;
export const MENU_CONTROL_ROW_CLASS = HUD_MENU_CONTROL_ROW_CLASS;
export const MENU_CONTROL_ITEM_CLASS = HUD_MENU_CONTROL_ITEM_CLASS;
export const MENU_PREFERENCE_GROUP_CLASS = HUD_MENU_PREFERENCE_GROUP_CLASS;
export const MENU_PREFERENCE_GROUP_SUMMARY_CLASS =
  HUD_MENU_PREFERENCE_GROUP_SUMMARY_CLASS;
export const MENU_PREFERENCE_GROUP_SUMMARY_DEFAULT_CLASS =
  HUD_MENU_PREFERENCE_GROUP_SUMMARY_DEFAULT_CLASS;
export const MENU_PREFERENCE_GROUP_SUMMARY_EXPANDED_CLASS =
  HUD_MENU_PREFERENCE_GROUP_SUMMARY_EXPANDED_CLASS;
export const MENU_PREFERENCE_GROUP_SUMMARY_DISABLED_CLASS =
  HUD_MENU_PREFERENCE_GROUP_SUMMARY_DISABLED_CLASS;
export const MENU_PREFERENCE_GROUP_BODY_CLASS =
  HUD_MENU_PREFERENCE_GROUP_BODY_CLASS;
export const MENU_PREFERENCE_GROUP_BODY_INSET_SM_CLASS =
  HUD_MENU_PREFERENCE_GROUP_BODY_INSET_SM_CLASS;
export const MENU_PREFERENCE_GROUP_BODY_INSET_MD_CLASS =
  HUD_MENU_PREFERENCE_GROUP_BODY_INSET_MD_CLASS;
export const MENU_PREFERENCE_GROUP_BODY_DENSITY_DEFAULT_CLASS =
  HUD_MENU_PREFERENCE_GROUP_BODY_DENSITY_DEFAULT_CLASS;
export const MENU_PREFERENCE_GROUP_BODY_DENSITY_COMPACT_CLASS =
  HUD_MENU_PREFERENCE_GROUP_BODY_DENSITY_COMPACT_CLASS;
export const MENU_ICON_BUTTON_BASE_CLASS = HUD_MENU_ICON_BUTTON_BASE_CLASS;
export const MENU_ICON_BUTTON_DEFAULT_CLASS =
  HUD_MENU_ICON_BUTTON_DEFAULT_CLASS;
export const MENU_ICON_BUTTON_WARNING_CLASS =
  HUD_MENU_ICON_BUTTON_WARNING_CLASS;
export const MENU_ICON_BUTTON_DANGER_CLASS = HUD_MENU_ICON_BUTTON_DANGER_CLASS;
export const SUBMENU_PANEL_CLASS = HUD_SUBMENU_PANEL_CLASS;
export const SUBMENU_TRIGGER_OPEN_CLASS = HUD_SUBMENU_TRIGGER_OPEN_CLASS;
export const PAGE_EYEBROW_CLASS = HUD_PAGE_EYEBROW_CLASS;
export const PAGE_TITLE_CLASS = HUD_PAGE_TITLE_CLASS;
export const FIELD_CLASS = HUD_FIELD_CLASS;
export const FIELD_LABEL_BASE_CLASS = HUD_FIELD_LABEL_BASE_CLASS;
export const FIELD_LABEL_DEFAULT_CLASS = HUD_FIELD_LABEL_DEFAULT_CLASS;
export const FIELD_LABEL_MUTED_CLASS = HUD_FIELD_LABEL_MUTED_CLASS;
export const FIELD_LABEL_ERROR_CLASS = HUD_FIELD_LABEL_ERROR_CLASS;
export const FIELD_LABEL_DISABLED_CLASS = HUD_FIELD_LABEL_DISABLED_CLASS;
export const FIELD_REQUIRED_MARK_CLASS = HUD_FIELD_REQUIRED_MARK_CLASS;
export const FIELD_HINT_CLASS = HUD_FIELD_HINT_CLASS;
export const FIELD_ERROR_CLASS = HUD_FIELD_ERROR_CLASS;
export const FIELD_LABEL_CLASS = HUD_FIELD_LABEL_CLASS;
export const INPUT_BASE_CLASS = HUD_INPUT_BASE_CLASS;
export const INPUT_DEFAULT_CLASS = HUD_INPUT_DEFAULT_CLASS;
export const INPUT_INLINE_CLASS = HUD_INPUT_INLINE_CLASS;
export const TEXTAREA_BASE_CLASS = HUD_TEXTAREA_BASE_CLASS;
export const TEXTAREA_DEFAULT_CLASS = HUD_TEXTAREA_DEFAULT_CLASS;
export const TEXTAREA_INLINE_CLASS = HUD_TEXTAREA_INLINE_CLASS;
export const SELECT_BASE_CLASS = HUD_SELECT_BASE_CLASS;
export const SELECT_DEFAULT_CLASS = HUD_SELECT_DEFAULT_CLASS;
export const SELECT_INLINE_CLASS = HUD_SELECT_INLINE_CLASS;
export const SEGMENTED_CONTROL_CLASS = HUD_SEGMENTED_CONTROL_CLASS;
export const SEGMENTED_CONTROL_BARE_CLASS = HUD_SEGMENTED_CONTROL_BARE_CLASS;
export const SEGMENTED_ITEM_CLASS = HUD_SEGMENTED_ITEM_CLASS;
export const SEGMENTED_ITEM_SM_CLASS = HUD_SEGMENTED_ITEM_SM_CLASS;
export const SEGMENTED_ITEM_MD_CLASS = HUD_SEGMENTED_ITEM_MD_CLASS;
export const SEGMENTED_ITEM_BARE_SM_CLASS = HUD_SEGMENTED_ITEM_BARE_SM_CLASS;
export const SEGMENTED_ITEM_ACTIVE_CLASS = HUD_SEGMENTED_ITEM_ACTIVE_CLASS;
export const SEGMENTED_ITEM_INACTIVE_CLASS = HUD_SEGMENTED_ITEM_INACTIVE_CLASS;
export const SEGMENTED_ITEM_DISABLED_CLASS = HUD_SEGMENTED_ITEM_DISABLED_CLASS;
export const SELECTION_CHIP_BASE_CLASS = HUD_SELECTION_CHIP_BASE_CLASS;
export const SELECTION_CHIP_DEFAULT_CLASS = HUD_SELECTION_CHIP_DEFAULT_CLASS;
export const SELECTION_CHIP_COMPACT_CLASS = HUD_SELECTION_CHIP_COMPACT_CLASS;
export const SELECTION_CHIP_SELECTED_CLASS = HUD_SELECTION_CHIP_SELECTED_CLASS;
export const SELECTION_CHIP_UNSELECTED_CLASS =
  HUD_SELECTION_CHIP_UNSELECTED_CLASS;
export const SOFT_TEXT_BUTTON_CLASS = HUD_SOFT_TEXT_BUTTON_CLASS;
export const SOFT_ICON_BUTTON_CLASS = HUD_SOFT_ICON_BUTTON_CLASS;
export const DROPDOWN_ITEM_CLASS = HUD_DROPDOWN_ITEM_CLASS;
export const DROPDOWN_ITEM_DEFAULT_CLASS = HUD_DROPDOWN_ITEM_DEFAULT_CLASS;
export const DROPDOWN_ITEM_ACTIVE_CLASS = HUD_DROPDOWN_ITEM_ACTIVE_CLASS;
export const INLINE_INPUT_CLASS = HUD_INLINE_INPUT_CLASS;
