import { cva } from 'class-variance-authority'
import { FIELD_CLASSES } from './classes'

export const FIELD_SLOT_VARIANTS = {
  root: `${FIELD_CLASSES.root} block w-full text-[color:var(--ds-color-text)]`,
  error: `${FIELD_CLASSES.error} mt-[7px] flex items-start gap-1.5 text-[14px] leading-5 text-[color:var(--ds-color-danger-text)] sm:text-[13px] sm:leading-[19px]`,
  errorIcon: `${FIELD_CLASSES.errorIcon} mt-0.5 size-[15px] flex-[0_0_15px]`,
  errorMark: [
    FIELD_CLASSES.errorMark,
    'mt-0.5 grid size-[15px] flex-[0_0_15px] place-items-center rounded-[999px] border border-current',
    '[font-family:var(--ds-font-family-mono,ui-monospace,monospace)] text-[10px] font-bold leading-none',
  ].join(' '),
} as const

export const fieldLabelVariants = cva(
  `${FIELD_CLASSES.label} mb-[7px] block text-[15px] font-semibold leading-[21px] tracking-[-0.006em] sm:text-[14px] sm:leading-5`,
  {
    variants: {
      required: {
        true: "after:ms-1 after:text-[color:var(--ds-color-danger-text)] after:content-['*']",
      },
      disabled: {
        true: 'text-[color:var(--ds-color-text-muted)]',
      },
    },
  },
)

export const fieldDescriptionVariants = cva(
  `${FIELD_CLASSES.description} mt-[7px] text-[14px] leading-5 text-[color:var(--ds-color-text-muted)] sm:text-[13px] sm:leading-[19px]`,
  {
    variants: {
      disabled: {
        true: 'text-[color:var(--ds-color-text-muted)]',
      },
    },
  },
)

export const controlFrameVariants = cva(
  [
    'min-h-11 rounded-[var(--mk-input-radius,var(--ds-radius-md,8px))] border',
    'border-[color:var(--mk-input-border,var(--ds-color-border))]',
    'bg-[var(--mk-input-bg,var(--ds-color-surface))]',
    'shadow-[inset_0_1px_0_rgb(255_255_255_/_14%),0_1px_2px_rgb(0_0_0_/_4%)]',
    '[transition:border-color_120ms_ease,box-shadow_120ms_ease,background-color_120ms_ease]',
    'motion-reduce:duration-[1ms] sm:min-h-[38px] forced-colors:border-[ButtonText]',
    '[@media(pointer:coarse)]:min-h-11',
  ],
  {
    variants: {
      disabled: {
        true: [
          'cursor-not-allowed bg-[var(--ds-color-surface-subtle)]',
          'text-[color:var(--ds-color-text-muted)] opacity-[0.68] forced-colors:text-[GrayText]',
        ].join(' '),
      },
      readOnly: {
        true: 'bg-[color-mix(in_oklab,var(--ds-color-surface-subtle)_68%,var(--ds-color-surface))]',
      },
      focused: {
        true: [
          'border-[color:color-mix(in_oklab,var(--ds-color-focus)_72%,var(--ds-color-border))]',
          'outline-none shadow-[0_0_0_3px_var(--mk-control-ring),inset_0_1px_0_rgb(255_255_255_/_12%)]',
          'forced-colors:outline-[Highlight]',
        ].join(' '),
      },
      invalid: {
        true: 'border-[color:color-mix(in_oklab,var(--ds-color-danger)_72%,var(--ds-color-border))]',
      },
    },
    compoundVariants: [
      {
        invalid: true,
        focused: true,
        class: 'shadow-[0_0_0_3px_var(--mk-control-invalid-ring)]',
      },
    ],
  },
)
