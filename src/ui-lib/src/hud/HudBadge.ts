export type HudBadgeTone = 'neutral' | 'accent';

export type HudBadgeOptions = {
  label: string;
  tone?: HudBadgeTone;
  title?: string;
  className?: string;
  leading?: HTMLElement | SVGElement | null;
};

const HUD_BADGE_BASE_CLASS =
  'inline-flex items-center justify-center rounded-md px-1.5 py-0.5 text-[10px] font-semibold tracking-[0.08em]';

const HUD_BADGE_TONE_CLASS: Record<HudBadgeTone, string> = {
  neutral: 'bg-surface-muted text-muted-foreground',
  accent: 'bg-primary-subtle-hover text-primary-emphasis',
};

export function createHudBadge(options: HudBadgeOptions): HTMLSpanElement {
  const badge = document.createElement('span');
  badge.setAttribute('data-component', 'HudBadge');
  badge.className =
    `${HUD_BADGE_BASE_CLASS} ${HUD_BADGE_TONE_CLASS[options.tone ?? 'neutral']} ${options.className ?? ''}`.trim();
  if (options.leading) {
    badge.appendChild(options.leading);
  }
  const label = document.createElement('span');
  label.textContent = options.label;
  badge.appendChild(label);
  if (typeof options.title === 'string' && options.title.trim().length > 0) {
    badge.title = options.title;
  }
  return badge;
}
