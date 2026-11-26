import {
  createIcon,
  type IconName,
} from '../../../../../ui-lib/src/hud/icons.ts';

type ActionButtonTone = 'neutral' | 'subtle' | 'ghost' | 'primary' | 'inverted';

type ActionButtonSize = 'sm' | 'md';

type ActionButtonIconPlacement = 'leading' | 'trailing';

type ActionButtonOptions = {
  label?: string;
  tone?: ActionButtonTone;
  size?: ActionButtonSize;
  icon?: IconName;
  iconPlacement?: ActionButtonIconPlacement;
  iconSize?: number;
  iconStrokeWidth?: number;
  leading?: HTMLElement;
  trailing?: HTMLElement;
  className?: string;
  dataRole?: string;
  onClick?: () => void;
};

export function ActionButton(options: ActionButtonOptions): HTMLButtonElement {
  const tone = options.tone ?? 'neutral';
  const size = options.size ?? 'sm';
  const iconPlacement = options.iconPlacement ?? 'leading';
  const button = document.createElement('button');
  button.type = 'button';
  button.className = [
    'inline-flex items-center justify-center gap-2 rounded-full transition-[background-color,color] duration-150',
    size === 'md' ? 'px-4 py-2.5 text-sm' : 'px-3 py-2 text-[13px]',
    tone === 'subtle'
      ? 'bg-surface-hover text-secondary-foreground font-medium hover:bg-surface-muted hover:text-foreground active:bg-surface-active'
      : tone === 'ghost'
        ? 'bg-transparent text-muted-foreground font-medium hover:bg-surface-hover hover:text-foreground active:bg-surface-muted active:text-foreground'
        : tone === 'primary'
          ? 'bg-neutral-solid text-primary-foreground font-semibold hover:bg-neutral-solid active:bg-muted-foreground'
          : tone === 'inverted'
            ? 'bg-card/10 text-primary-foreground font-semibold hover:bg-card/16 active:bg-card/22'
            : 'bg-surface-hover text-secondary-foreground font-medium hover:bg-surface-muted hover:text-foreground active:bg-surface-active',
    options.className ?? '',
  ]
    .join(' ')
    .trim();
  if (options.dataRole) {
    button.dataset.role = options.dataRole;
  }
  if (options.onClick) {
    button.addEventListener('click', options.onClick);
  }

  const icon = options.icon
    ? createIcon(options.icon, {
        size: options.iconSize ?? (size === 'md' ? 16 : 14),
        strokeWidth: options.iconStrokeWidth ?? 2,
      })
    : null;
  if (icon) {
    icon.classList.add('shrink-0');
    icon.setAttribute('aria-hidden', 'true');
  }

  if (options.leading) {
    button.append(options.leading);
  }
  if (icon && iconPlacement === 'leading') {
    button.append(icon);
  }
  if (options.label) {
    const label = document.createElement('span');
    label.textContent = options.label;
    button.append(label);
  }
  if (icon && iconPlacement === 'trailing') {
    button.append(icon);
  }
  if (options.trailing) {
    button.append(options.trailing);
  }

  return button;
}

export type {
  ActionButtonIconPlacement,
  ActionButtonOptions,
  ActionButtonSize,
  ActionButtonTone,
};
