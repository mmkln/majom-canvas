import { ElementStatus } from '../elements/ElementStatus.ts';
import type { IconName } from './icons.ts';
import type { I18nService } from '../../../i18n/index.ts';

export const STATUS_ORDER: readonly ElementStatus[] = [
  ElementStatus.Done,
  ElementStatus.InProgress,
  ElementStatus.Pending,
  ElementStatus.Defined,
];

export const STATUS_ICON_MAP: Readonly<Record<ElementStatus, IconName>> = {
  [ElementStatus.Done]: 'check',
  [ElementStatus.InProgress]: 'arrow-path',
  [ElementStatus.Pending]: 'status-pending',
  [ElementStatus.Defined]: 'map-pin',
};

export const STATUS_ICON_TONE_CLASS: Readonly<Record<ElementStatus, string>> = {
  [ElementStatus.Done]: 'text-success-emphasis',
  [ElementStatus.InProgress]: 'text-info-emphasis',
  [ElementStatus.Pending]: 'text-warning-emphasis',
  [ElementStatus.Defined]: 'text-muted-foreground',
};

export const STATUS_BADGE_TONE_CLASS: Readonly<Record<ElementStatus, string>> =
  {
    [ElementStatus.Done]:
      'w-fit shrink-0 justify-start gap-1 rounded-md bg-success-subtle px-2 py-0.5 text-[11px] font-medium tracking-normal text-success-emphasis',
    [ElementStatus.InProgress]:
      'w-fit shrink-0 justify-start gap-1 rounded-md bg-info-subtle px-2 py-0.5 text-[11px] font-medium tracking-normal text-info-emphasis',
    [ElementStatus.Pending]:
      'w-fit shrink-0 justify-start gap-1 rounded-md bg-warning-subtle px-2 py-0.5 text-[11px] font-medium tracking-normal text-warning-emphasis',
    [ElementStatus.Defined]:
      'w-fit shrink-0 justify-start gap-1 rounded-md bg-surface-muted px-2 py-0.5 text-[11px] font-medium tracking-normal text-secondary-foreground',
  };

type StatusTranslationApi = Pick<I18nService, 't'>;

export function getStatusLabel(
  status: ElementStatus,
  i18n?: StatusTranslationApi
): string {
  switch (status) {
    case ElementStatus.InProgress:
      return i18n?.t('status.inProgress') ?? 'In progress';
    case ElementStatus.Pending:
      return i18n?.t('status.pending') ?? 'Pending';
    case ElementStatus.Done:
      return i18n?.t('status.done') ?? 'Done';
    case ElementStatus.Defined:
    default:
      return i18n?.t('status.defined') ?? 'Defined';
  }
}

export function getMixedStatusLabel(i18n?: StatusTranslationApi): string {
  return i18n?.t('status.mixed') ?? 'Mixed';
}
