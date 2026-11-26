import {
  createIcon,
  type IconName,
} from '../../../../../ui-lib/src/hud/icons.ts';

type IconButtonTone = 'ghost' | 'subtle' | 'inverted';

type IconButtonSize = 'sm' | 'md';

type IconButtonOptions = {
  icon: IconName;
  tone?: IconButtonTone;
  size?: IconButtonSize;
  title: string;
  ariaLabel?: string;
  className?: string;
  dataRole?: string;
  onClick?: () => void;
};

export function IconButton(options: IconButtonOptions): HTMLButtonElement {
  const tone = options.tone ?? 'ghost';
  const size = options.size ?? 'sm';
  const button = document.createElement('button');
  button.type = 'button';
  button.title = options.title;
  button.setAttribute('aria-label', options.ariaLabel ?? options.title);
  button.className = [
    'inline-flex items-center justify-center rounded-full transition-[background-color,color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/80',
    size === 'md' ? 'h-9 w-9' : 'h-[34px] w-[34px]',
    tone === 'subtle'
      ? 'bg-surface-hover text-secondary-foreground hover:bg-surface-muted active:bg-surface-active active:text-foreground'
      : tone === 'inverted'
        ? 'bg-card/10 text-primary-foreground hover:bg-card/16 active:bg-card/22'
        : 'bg-transparent text-muted-foreground hover:bg-surface-hover hover:text-foreground active:bg-surface-muted active:text-foreground',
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

  const icon = createIcon(options.icon, {
    size: size === 'md' ? 16 : 14,
    strokeWidth: 1.9,
  });
  icon.classList.add('shrink-0');
  icon.setAttribute('aria-hidden', 'true');
  button.append(icon);
  return button;
}

export type { IconButtonOptions, IconButtonSize, IconButtonTone };
