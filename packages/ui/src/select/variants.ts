import { cva } from 'class-variance-authority'
import { UI_FONT_VARIANTS } from '../shared/variants'
import { SELECT_CLASSES } from './classes'

export const selectTriggerVariants = cva(
  [
    `${SELECT_CLASSES.trigger} flex w-full items-center justify-between gap-2`,
    UI_FONT_VARIANTS,
    'cursor-default px-[13px] pe-[10px] text-left',
    'text-[16px] leading-[22px] text-[color:var(--ds-color-text)] sm:text-[14px] sm:leading-5',
    '[&_[data-placeholder]]:text-[color:var(--ds-color-text-muted)]',
  ],
  {
    variants: {
      disabled: {
        false: 'hover:border-[color:var(--mk-control-border-hover)]',
      },
    },
    defaultVariants: {
      disabled: false,
    },
  },
)

export const selectIconVariants = cva(
  `${SELECT_CLASSES.icon} grid size-5 flex-[0_0_20px] place-items-center text-[color:var(--ds-color-text-muted)] [transition:transform_140ms_ease] motion-reduce:duration-[1ms] [&>svg]:size-4`,
  {
    variants: {
      open: {
        true: 'rotate-180',
      },
    },
  },
)

export const SELECT_SLOT_VARIANTS = {
  positioner: `${SELECT_CLASSES.positioner} z-[var(--mk-popover-z,50)] max-w-[calc(100vw-16px)]`,
  popover: [
    SELECT_CLASSES.popover,
    UI_FONT_VARIANTS,
    'w-[max(var(--anchor-width),14rem)] max-w-[min(var(--available-width),calc(100vw-16px))]',
    'max-h-[min(var(--available-height),22rem)] overflow-hidden rounded-[calc(var(--ds-radius-md)+2px)]',
    'border border-[color:var(--ds-color-border)] bg-[var(--ds-color-surface)] p-[5px]',
    'text-[color:var(--ds-color-text)] shadow-[var(--mk-floating-shadow)]',
    'origin-[var(--transform-origin)] scale-100 opacity-100',
    '[transition:opacity_120ms_ease,transform_120ms_ease] motion-reduce:duration-[1ms]',
    'data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0',
    'data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0',
    'forced-colors:border-[ButtonText]',
  ].join(' '),
  list: `${SELECT_CLASSES.list} max-h-[min(var(--available-height),21rem)] overflow-y-auto overscroll-contain`,
  option: [
    SELECT_CLASSES.option,
    'grid min-h-[42px] grid-cols-[minmax(0,1fr)_20px] items-center gap-[10px]',
    'rounded-[var(--ds-radius-sm)] px-[9px] py-2 text-[14px] leading-5',
    'text-[color:var(--ds-color-text)] outline-none',
    'data-[highlighted]:bg-[var(--ds-color-surface-subtle)] data-[selected]:font-semibold',
    'data-[disabled]:text-[color:var(--ds-color-text-muted)] data-[disabled]:opacity-50',
    '[@media(pointer:coarse)]:min-h-11',
  ].join(' '),
  optionCopy: `${SELECT_CLASSES.optionCopy} grid min-w-0 gap-px`,
  optionLabel: `${SELECT_CLASSES.optionLabel} overflow-hidden text-ellipsis whitespace-nowrap`,
  optionDescription: `${SELECT_CLASSES.optionDescription} text-[12px] font-normal leading-[17px] text-[color:var(--ds-color-text-muted)]`,
  optionIndicator: `${SELECT_CLASSES.optionIndicator} grid size-5 place-items-center text-[color:var(--ds-color-accent)] [&>svg]:size-[15px]`,
} as const
