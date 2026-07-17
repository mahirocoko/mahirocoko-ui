import { cva } from 'class-variance-authority'
import { UI_FONT_VARIANTS } from '../shared/variants'
import { TABS_CLASSES } from './classes'

export const tabsRootVariants = cva(
  [`${TABS_CLASSES.root} min-w-0`, UI_FONT_VARIANTS, 'text-[color:var(--ds-color-text)]'],
  {
    variants: {
      orientation: {
        horizontal: 'flex flex-col gap-4',
        vertical: 'grid grid-cols-[minmax(9rem,max-content)_minmax(0,1fr)] items-start gap-5',
      },
    },
    defaultVariants: {
      orientation: 'horizontal',
    },
  },
)

export const tabsListVariants = cva(
  [
    `${TABS_CLASSES.list} min-w-0 rounded-[var(--ds-radius-md)] border border-[color:var(--ds-color-border-subtle)]`,
    'bg-[var(--ds-color-surface-subtle)] p-1',
  ],
  {
    variants: {
      orientation: {
        horizontal: 'flex w-fit max-w-full items-center gap-1 overflow-x-auto',
        vertical: 'flex w-full flex-col items-stretch gap-1',
      },
    },
    defaultVariants: {
      orientation: 'horizontal',
    },
  },
)

export const tabsTabVariants = cva(
  [
    `${TABS_CLASSES.tab} relative inline-flex min-h-10 min-w-0 items-center justify-center`,
    'cursor-pointer rounded-[calc(var(--ds-radius-md)-4px)] border border-transparent px-3 py-2',
    'text-[14px] font-medium leading-5 text-[color:var(--ds-color-text-muted)] outline-none',
    '[transition:background-color_120ms_ease,border-color_120ms_ease,box-shadow_120ms_ease,color_120ms_ease]',
    'hover:bg-[var(--ds-color-surface)] hover:text-[color:var(--ds-color-text)]',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ds-color-focus)]',
    'data-disabled:pointer-events-none data-disabled:cursor-not-allowed data-disabled:text-[color:var(--ds-color-text-disabled)] data-disabled:opacity-[var(--ds-disabled-opacity)]',
    'motion-reduce:duration-[1ms] forced-colors:focus-visible:outline-[Highlight]',
  ],
  {
    variants: {
      orientation: {
        horizontal: 'flex-none whitespace-nowrap',
        vertical: 'w-full justify-start text-left',
      },
      selected: {
        true: [
          'border-[color:var(--ds-color-border-subtle)] bg-[var(--ds-color-surface)]',
          'font-semibold text-[color:var(--ds-color-accent-text)]',
          'shadow-[0_1px_2px_rgb(0_0_0_/_6%),inset_0_1px_0_rgb(255_255_255_/_12%)]',
          'hover:text-[color:var(--ds-color-accent-text)]',
          'forced-colors:border-[Highlight] forced-colors:text-[Highlight]',
        ].join(' '),
      },
    },
    defaultVariants: {
      orientation: 'horizontal',
      selected: false,
    },
  },
)

export const tabsPanelVariants = cva(
  [
    `${TABS_CLASSES.panel} min-w-0 rounded-[var(--ds-radius-lg)]`,
    'border border-[color:var(--ds-color-border-subtle)] bg-[var(--ds-color-surface)] p-5',
    'text-[14px] leading-6 text-[color:var(--ds-color-text)]',
    'shadow-[0_1px_2px_rgb(0_0_0_/_4%)] outline-none',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ds-color-focus)]',
    'forced-colors:border-[ButtonText] forced-colors:focus-visible:outline-[Highlight]',
  ],
  {
    variants: {
      orientation: {
        horizontal: 'w-full',
        vertical: 'w-full self-stretch',
      },
    },
    defaultVariants: {
      orientation: 'horizontal',
    },
  },
)
