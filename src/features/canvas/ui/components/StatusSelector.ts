import { ElementStatus } from '../../elements/ElementStatus.ts';
import { createIcon } from '../icons.ts';
import { createStepPicker } from '../primitives/index.ts';
import {
  getStatusLabel,
  getMixedStatusLabel,
  STATUS_ICON_MAP,
  STATUS_ICON_TONE_CLASS,
  STATUS_ORDER,
} from '../statusPresentation.ts';
import type { I18nService } from '../../../../i18n/index.ts';

const STATUS_LABEL_TONE_CLASS: Record<ElementStatus, string> = {
  [ElementStatus.Done]: 'text-success-emphasis',
  [ElementStatus.InProgress]: 'text-info-emphasis',
  [ElementStatus.Pending]: 'text-warning-emphasis',
  [ElementStatus.Defined]: 'text-secondary-foreground',
};

const STATUS_LABEL_MIXED_TONE_CLASS = 'text-secondary-foreground';

const STATUS_TRIGGER_BG_CLASS: Record<ElementStatus, string> = {
  [ElementStatus.Done]: 'bg-success-subtle/70',
  [ElementStatus.InProgress]: 'bg-info-subtle/70',
  [ElementStatus.Pending]: 'bg-warning-subtle/70',
  [ElementStatus.Defined]: 'bg-surface-muted',
};

const STATUS_TRIGGER_MIXED_BG_CLASS = 'bg-surface-muted/60';

const STATUS_STEP_TONE_CLASS: Record<ElementStatus, string> = {
  [ElementStatus.Done]:
    'bg-success-subtle/60 text-success-emphasis hover:bg-success-subtle hover:text-success-emphasis',
  [ElementStatus.InProgress]:
    'bg-info-subtle/60 text-info-emphasis hover:bg-info-subtle hover:text-info-emphasis',
  [ElementStatus.Pending]:
    'bg-warning-subtle/60 text-warning-emphasis hover:bg-warning-subtle hover:text-warning-emphasis',
  [ElementStatus.Defined]:
    'bg-surface-muted text-secondary-foreground hover:bg-surface-active/80 hover:text-secondary-foreground',
};

const STATUS_STEP_MIXED_TONE_CLASS =
  'bg-surface-muted/60 text-secondary-foreground hover:bg-surface-active/70 hover:text-secondary-foreground';

const STATUS_STEP_ORDER: readonly ElementStatus[] = [
  ElementStatus.Defined,
  ElementStatus.Pending,
  ElementStatus.InProgress,
  ElementStatus.Done,
];

type StatusSelectorOptions = {
  i18n?: Pick<I18nService, 't'>;
  onStatusChange: (status: ElementStatus) => void;
};

export class StatusSelector {
  public readonly element: HTMLDivElement;

  private readonly i18n: Pick<I18nService, 't'> | undefined;
  private readonly onStatusChange: (status: ElementStatus) => void;
  private readonly triggerBtn: HTMLButtonElement;
  private readonly prevBtn: HTMLButtonElement;
  private readonly nextBtn: HTMLButtonElement;
  private readonly panel: HTMLDivElement;
  private readonly statusLabel: HTMLSpanElement;
  private currentStatus: ElementStatus | null = null;
  private open = false;

  constructor(options: StatusSelectorOptions) {
    this.i18n = options.i18n;
    this.onStatusChange = options.onStatusChange;

    const picker = createStepPicker({
      previousLabel: this.i18n?.t('status.previous') ?? 'Previous status',
      nextLabel: this.i18n?.t('status.next') ?? 'Next status',
    });
    this.element = picker.element;
    this.prevBtn = picker.previousButton;
    this.triggerBtn = picker.triggerButton;
    this.nextBtn = picker.nextButton;
    this.triggerBtn.setAttribute('aria-haspopup', 'menu');
    this.triggerBtn.setAttribute('aria-expanded', 'false');
    this.statusLabel = picker.triggerLabel;
    this.statusLabel.classList.add(STATUS_LABEL_MIXED_TONE_CLASS);

    this.panel = document.createElement('div');
    this.panel.className =
      'absolute left-0 top-[calc(100%+8px)] z-[90] hidden min-w-[176px] max-w-[216px] overflow-hidden rounded-xl border border-border/90 bg-card shadow-[0_10px_22px_rgba(15,23,42,0.10)]';

    this.element.append(
      this.prevBtn,
      this.triggerBtn,
      this.nextBtn,
      this.panel
    );

    this.triggerBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      this.setOpen(!this.open);
    });
    this.prevBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      this.stepStatus(-1);
    });
    this.nextBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      this.stepStatus(1);
    });

    window.addEventListener('resize', this.onWindowResize);
    window.addEventListener('mousedown', this.onDocumentMouseDown);
    window.addEventListener('keydown', this.onWindowKeyDown);
    this.syncUi();
  }

  public setState(status: ElementStatus | null): void {
    this.currentStatus = status;
    this.syncUi();
  }

  public close(): void {
    this.setOpen(false);
  }

  public destroy(): void {
    window.removeEventListener('resize', this.onWindowResize);
    window.removeEventListener('mousedown', this.onDocumentMouseDown);
    window.removeEventListener('keydown', this.onWindowKeyDown);
  }

  private readonly onWindowResize = (): void => {
    if (!this.open) return;
    this.positionDropdown();
  };

  private readonly onDocumentMouseDown = (event: MouseEvent): void => {
    if (!this.open) return;
    const target = event.target;
    if (!(target instanceof Node)) return;
    if (this.element.contains(target)) return;
    this.setOpen(false);
  };

  private readonly onWindowKeyDown = (event: KeyboardEvent): void => {
    if (!this.open) return;
    if (event.key !== 'Escape') return;
    this.setOpen(false);
  };

  private setOpen(open: boolean): void {
    if (this.open === open) return;
    this.open = open;
    this.panel.classList.toggle('hidden', !open);
    this.triggerBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) {
      this.positionDropdown();
    }
  }

  private positionDropdown(): void {
    const anchorGap = 8;
    const viewportPadding = 8;
    this.panel.style.left = '0';
    this.panel.style.right = 'auto';
    this.panel.style.top = `calc(100% + ${anchorGap}px)`;
    this.panel.style.bottom = 'auto';
    this.panel.style.maxHeight = '';
    this.panel.style.overflowY = 'hidden';

    const rightOverflow =
      this.panel.getBoundingClientRect().right >
      window.innerWidth - viewportPadding;
    if (rightOverflow) {
      this.panel.style.left = 'auto';
      this.panel.style.right = '0';
    }
    const leftOverflow =
      this.panel.getBoundingClientRect().left < viewportPadding;
    if (leftOverflow) {
      this.panel.style.left = '0';
      this.panel.style.right = 'auto';
    }

    const triggerRect = this.triggerBtn.getBoundingClientRect();
    const panelHeight = this.panel.getBoundingClientRect().height;
    const spaceBelow =
      window.innerHeight - triggerRect.bottom - viewportPadding;
    const spaceAbove = triggerRect.top - viewportPadding;

    const openUpward = panelHeight > spaceBelow && spaceAbove > spaceBelow;
    if (openUpward) {
      this.panel.style.top = 'auto';
      this.panel.style.bottom = `calc(100% + ${anchorGap}px)`;
    }

    const availableSpace = openUpward ? spaceAbove : spaceBelow;
    if (panelHeight > availableSpace) {
      this.panel.style.maxHeight = `${Math.max(120, Math.floor(availableSpace))}px`;
      this.panel.style.overflowY = 'auto';
    }
  }

  private renderOptions(): void {
    this.panel.innerHTML = '';
    STATUS_ORDER.forEach((status) => {
      const isActive = this.currentStatus === status;
      const leading = createIcon(STATUS_ICON_MAP[status], {
        size: 14,
        strokeWidth: 1.7,
      });
      leading.classList.add('shrink-0', STATUS_ICON_TONE_CLASS[status]);

      const trailing = isActive
        ? createIcon('check', { size: 14, strokeWidth: 2 })
        : null;
      trailing?.classList.add('shrink-0', 'text-secondary-foreground');

      const option = document.createElement('button');
      option.type = 'button';
      option.className = isActive
        ? 'flex w-full items-center justify-between bg-surface-muted p-3.5 text-left text-[12px] font-medium text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
        : 'flex w-full items-center justify-between p-3.5 text-left text-[12px] font-medium text-secondary-foreground transition-colors hover:bg-surface-hover hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

      const content = document.createElement('span');
      content.className = 'inline-flex min-w-0 items-center gap-2';
      const label = document.createElement('span');
      label.className = 'truncate';
      label.textContent = getStatusLabel(status, this.i18n);
      content.append(leading, label);
      option.appendChild(content);
      if (trailing) {
        option.appendChild(trailing);
      }
      option.addEventListener('click', (event) => {
        event.stopPropagation();
        if (this.currentStatus === status) {
          this.setOpen(false);
          return;
        }
        this.currentStatus = status;
        this.syncUi();
        this.onStatusChange(status);
        this.setOpen(false);
      });

      this.panel.appendChild(option);
    });
  }

  private syncUi(): void {
    this.setStatusLabelTone(null);
    this.setTriggerStatusBackground(null);
    this.setStepButtonsStatusTone(null);

    if (this.currentStatus === null) {
      this.statusLabel.textContent = getMixedStatusLabel(this.i18n);
      this.setStatusLabelTone(null);
      this.setTriggerStatusBackground(null);
      this.setStepButtonsStatusTone(null);
      this.prevBtn.disabled = true;
      this.nextBtn.disabled = true;
    } else {
      this.statusLabel.textContent = getStatusLabel(
        this.currentStatus,
        this.i18n
      );
      this.setStatusLabelTone(this.currentStatus);
      this.setTriggerStatusBackground(this.currentStatus);
      this.setStepButtonsStatusTone(this.currentStatus);

      const index = STATUS_STEP_ORDER.indexOf(this.currentStatus);
      this.prevBtn.disabled = index <= 0;
      this.nextBtn.disabled = index >= STATUS_STEP_ORDER.length - 1;
    }

    const triggerText =
      this.currentStatus !== null
        ? getStatusLabel(this.currentStatus, this.i18n)
        : (this.i18n?.t('status.mixedSelection') ?? 'Mixed status');
    const triggerLabel =
      this.i18n?.t('status.trigger', { status: triggerText }) ??
      `Status: ${triggerText}`;
    this.triggerBtn.title = triggerLabel;
    this.triggerBtn.setAttribute('aria-label', triggerLabel);
    this.renderOptions();
    if (this.open) {
      this.positionDropdown();
    }
  }

  private stepStatus(direction: -1 | 1): void {
    if (this.currentStatus === null) return;
    const currentIndex = STATUS_STEP_ORDER.indexOf(this.currentStatus);
    if (currentIndex === -1) return;
    const nextIndex = currentIndex + direction;
    if (nextIndex < 0 || nextIndex >= STATUS_STEP_ORDER.length) return;
    const nextStatus = STATUS_STEP_ORDER[nextIndex];
    this.currentStatus = nextStatus;
    this.syncUi();
    this.onStatusChange(nextStatus);
    this.setOpen(false);
  }

  private setStatusLabelTone(status: ElementStatus | null): void {
    [
      STATUS_LABEL_MIXED_TONE_CLASS,
      ...Object.values(STATUS_LABEL_TONE_CLASS),
    ].forEach((tone) => this.statusLabel.classList.remove(tone));
    if (status === null) {
      this.statusLabel.classList.add(STATUS_LABEL_MIXED_TONE_CLASS);
      return;
    }
    this.statusLabel.classList.add(STATUS_LABEL_TONE_CLASS[status]);
  }

  private setTriggerStatusBackground(status: ElementStatus | null): void {
    [
      STATUS_TRIGGER_MIXED_BG_CLASS,
      ...Object.values(STATUS_TRIGGER_BG_CLASS),
    ].forEach((tone) => this.triggerBtn.classList.remove(tone));
    if (status === null) {
      this.triggerBtn.classList.add(STATUS_TRIGGER_MIXED_BG_CLASS);
      return;
    }
    this.triggerBtn.classList.add(STATUS_TRIGGER_BG_CLASS[status]);
  }

  private setStepButtonsStatusTone(status: ElementStatus | null): void {
    [
      STATUS_STEP_MIXED_TONE_CLASS,
      ...Object.values(STATUS_STEP_TONE_CLASS),
    ].forEach((tone) => {
      const tokens = tone.split(' ').filter(Boolean);
      this.prevBtn.classList.remove(...tokens);
      this.nextBtn.classList.remove(...tokens);
    });
    const toneClass =
      status === null
        ? STATUS_STEP_MIXED_TONE_CLASS
        : STATUS_STEP_TONE_CLASS[status];
    const tokens = toneClass.split(' ').filter(Boolean);
    this.prevBtn.classList.add(...tokens);
    this.nextBtn.classList.add(...tokens);
  }
}
