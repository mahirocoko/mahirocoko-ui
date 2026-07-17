import { UI_FONT_VARIANTS } from '../shared/variants'
import { COLLAPSIBLE_CLASSES } from './classes'

export const COLLAPSIBLE_VARIANTS = {
  root: [
    COLLAPSIBLE_CLASSES.root,
    UI_FONT_VARIANTS,
    'w-full overflow-hidden rounded-[calc(var(--ds-radius-md)+2px)]',
    'border border-[color:var(--ds-color-border)] bg-[var(--ds-color-surface)]',
    'text-[color:var(--ds-color-text)] shadow-sm',
    'data-[disabled]:opacity-55 forced-colors:border-[ButtonText]',
  ].join(' '),
  trigger: [
    COLLAPSIBLE_CLASSES.trigger,
    'flex min-h-11 w-full items-center justify-between gap-3 px-4 py-[11px] text-left',
    'bg-transparent text-[color:var(--ds-color-text)] outline-none',
    'hover:bg-[var(--ds-color-surface-subtle)]',
    'focus-visible:outline-2 focus-visible:outline-[var(--ds-color-focus)]',
    'focus-visible:-outline-offset-2 forced-colors:focus-visible:outline-[Highlight]',
    'data-[disabled]:cursor-not-allowed data-[disabled]:hover:bg-transparent',
  ].join(' '),
  label: `${COLLAPSIBLE_CLASSES.label} min-w-0 flex-1 text-[14px] leading-5 tracking-[-0.006em] [font-weight:650]`,
  indicator: [
    COLLAPSIBLE_CLASSES.indicator,
    'grid size-5 flex-[0_0_20px] place-items-center text-[color:var(--ds-color-text-muted)]',
    '[transition:transform_180ms_cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:duration-[1ms]',
    'data-[open]:rotate-180 [&>svg]:size-4',
  ].join(' '),
  panel: [
    COLLAPSIBLE_CLASSES.panel,
    'h-[var(--collapsible-panel-height)] overflow-hidden opacity-100',
    "[&[hidden]:not([hidden='until-found'])]:hidden",
    '[transition:height_200ms_cubic-bezier(0.2,0.8,0.2,1),opacity_160ms_ease]',
    'motion-reduce:duration-[1ms] data-[starting-style]:h-0 data-[starting-style]:opacity-0',
    'data-[ending-style]:h-0 data-[ending-style]:opacity-0',
    '[&>div]:border-t [&>div]:border-[color:var(--ds-color-border)]',
    '[&>div]:px-4 [&>div]:py-3 [&>div]:text-[14px] [&>div]:leading-[22px]',
    '[&>div]:text-[color:var(--ds-color-text-muted)]',
  ].join(' '),
} as const
