import {
  createIcon,
  type IconName,
} from '../../../../../ui-lib/src/hud/icons.ts';

type IconChipTone =
  | 'neutral'
  | 'dark'
  | 'info'
  | 'success'
  | 'warning'
  | 'danger';

type IconChipOptions = {
  icon: IconName;
  tone?: IconChipTone;
  size?: number;
  strokeWidth?: number;
  className?: string;
  iconClassName?: string;
  dataRole?: string;
};

export function IconChip(options: IconChipOptions): HTMLSpanElement {
  const tone = options.tone ?? 'neutral';
  const toneClass =
    tone === 'dark'
      ? 'bg-neutral-solid text-primary-foreground'
      : tone === 'info'
        ? 'bg-info-subtle text-info-emphasis'
        : tone === 'success'
          ? 'bg-success-subtle text-success-emphasis'
          : tone === 'warning'
            ? 'bg-warning-subtle text-warning-emphasis'
            : tone === 'danger'
              ? 'bg-destructive-subtle text-destructive-emphasis'
              : 'bg-surface-muted text-secondary-foreground';

  const element = document.createElement('span');
  element.className = [
    'inline-flex shrink-0 items-center justify-center rounded-full',
    toneClass,
    options.className ?? 'h-10 w-10',
  ]
    .join(' ')
    .trim();
  if (options.dataRole) {
    element.dataset.role = options.dataRole;
  }

  const icon = createIcon(options.icon, {
    size: options.size ?? 18,
    strokeWidth: options.strokeWidth ?? 1.9,
  });
  if (options.iconClassName) {
    icon.classList.add(...options.iconClassName.split(' ').filter(Boolean));
  }
  icon.setAttribute('aria-hidden', 'true');
  element.append(icon);
  return element;
}

export type { IconChipOptions, IconChipTone };
