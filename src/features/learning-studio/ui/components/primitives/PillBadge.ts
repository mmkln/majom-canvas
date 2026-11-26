type PillBadgeTone =
  | 'neutral'
  | 'info'
  | 'success'
  | 'warning'
  | 'danger'
  | 'inverted';

type PillBadgeOptions = {
  label: string;
  tone?: PillBadgeTone;
  size?: 'sm' | 'md';
  uppercase?: boolean;
  className?: string;
  dataRole?: string;
};

export function PillBadge(options: PillBadgeOptions): HTMLSpanElement {
  const element = document.createElement('span');
  const tone = options.tone ?? 'neutral';
  const size = options.size ?? 'sm';
  const toneClass =
    tone === 'info'
      ? 'bg-info-subtle text-info-emphasis'
      : tone === 'success'
        ? 'bg-success-subtle text-success-emphasis'
        : tone === 'warning'
          ? 'bg-warning-subtle text-warning-emphasis'
          : tone === 'danger'
            ? 'bg-destructive-subtle text-destructive-emphasis'
            : tone === 'inverted'
              ? 'bg-card/10 text-primary-foreground/80'
              : 'bg-surface-muted text-secondary-foreground';
  const sizeClass =
    size === 'md'
      ? 'px-3 py-1.5 text-xs tracking-[0.06em]'
      : 'px-2.5 py-1 text-[11px] tracking-[0.08em]';

  element.className = [
    'inline-flex items-center rounded-full font-semibold',
    sizeClass,
    options.uppercase ? 'uppercase' : '',
    toneClass,
    options.className ?? '',
  ]
    .join(' ')
    .trim();

  if (options.dataRole) {
    element.dataset.role = options.dataRole;
  }
  element.textContent = options.label;
  return element;
}

export type { PillBadgeOptions, PillBadgeTone };
