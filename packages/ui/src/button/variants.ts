import { cva } from 'class-variance-authority'
import { UI_FONT_VARIANTS } from '../shared/variants'
import { BUTTON_CLASSES } from './classes'
import type { BUTTON_COLORS, BUTTON_SIZES, BUTTON_VARIANTS } from './constants'

const BUTTON_ICON_SLOT_CLASSES = 'inline-grid size-4 flex-none place-items-center [&>svg]:size-4'

export const BUTTON_SLOT_VARIANTS = {
  leading: `${BUTTON_CLASSES.leading} ${BUTTON_ICON_SLOT_CLASSES}`,
  trailing: `${BUTTON_CLASSES.trailing} ${BUTTON_ICON_SLOT_CLASSES}`,
  spinner: `${BUTTON_CLASSES.spinner} inline-grid size-4 flex-none place-items-center animate-[mk-spin_720ms_linear_infinite] motion-reduce:[animation-duration:1.5s]`,
  label: `${BUTTON_CLASSES.label} min-w-0 overflow-hidden text-ellipsis whitespace-nowrap`,
} as const

const BUTTON_COLOR_VARIANTS = {
  neutral: [
    '[--mk-button-tone:var(--mh-semantic-color-neutral)]',
    '[--mk-button-tone-hover:var(--mh-semantic-color-neutral-hover)]',
    '[--mk-button-tone-active:var(--mh-semantic-color-neutral-active)]',
    '[--mk-button-tone-on:var(--mh-semantic-color-on-neutral)]',
    '[--mk-button-tone-subtle:var(--mh-semantic-color-neutral-subtle)]',
    '[--mk-button-tone-subtle-hover:var(--mh-semantic-color-neutral-subtle-hover)]',
    '[--mk-button-tone-subtle-active:var(--mh-semantic-color-neutral-subtle-active)]',
    '[--mk-button-tone-on-subtle:var(--mh-semantic-color-on-neutral-subtle)]',
    '[--mk-button-tone-border:var(--mh-semantic-color-neutral-border)]',
    '[--mk-button-tone-text:var(--mh-semantic-color-neutral-text)]',
  ].join(' '),
  primary: [
    '[--mk-button-tone:var(--mh-semantic-color-primary)]',
    '[--mk-button-tone-hover:var(--mh-semantic-color-primary-hover)]',
    '[--mk-button-tone-active:var(--mh-semantic-color-primary-active)]',
    '[--mk-button-tone-on:var(--mh-semantic-color-on-primary)]',
    '[--mk-button-tone-subtle:var(--mh-semantic-color-primary-subtle)]',
    '[--mk-button-tone-subtle-hover:var(--mh-semantic-color-primary-subtle-hover)]',
    '[--mk-button-tone-subtle-active:var(--mh-semantic-color-primary-subtle-active)]',
    '[--mk-button-tone-on-subtle:var(--mh-semantic-color-on-primary-subtle)]',
    '[--mk-button-tone-border:var(--mh-semantic-color-primary-border)]',
    '[--mk-button-tone-text:var(--mh-semantic-color-primary-text)]',
  ].join(' '),
  danger: [
    '[--mk-button-tone:var(--mh-semantic-color-danger)]',
    '[--mk-button-tone-hover:var(--mh-semantic-color-danger-hover)]',
    '[--mk-button-tone-active:var(--mh-semantic-color-danger-active)]',
    '[--mk-button-tone-on:var(--mh-semantic-color-on-danger)]',
    '[--mk-button-tone-subtle:var(--mh-semantic-color-danger-subtle)]',
    '[--mk-button-tone-subtle-hover:var(--mh-semantic-color-danger-subtle-hover)]',
    '[--mk-button-tone-subtle-active:var(--mh-semantic-color-danger-subtle-active)]',
    '[--mk-button-tone-on-subtle:var(--mh-semantic-color-on-danger-subtle)]',
    '[--mk-button-tone-border:var(--mh-semantic-color-danger-border)]',
    '[--mk-button-tone-text:var(--mh-semantic-color-danger-text)]',
  ].join(' '),
} satisfies Record<(typeof BUTTON_COLORS)[number], string>

const BUTTON_VARIANT_CLASSES = {
  solid: [
    'border-transparent',
    'bg-[var(--mk-button-tone)]',
    'text-[color:var(--mk-button-tone-on)]',
    '[box-shadow:inset_0_0_0_1px_rgb(255_255_255_/_7%),0_1px_2px_rgb(0_0_0_/_9%)]',
    'interactable:hover:bg-[var(--mk-button-tone-hover)]',
    'interactable:active:bg-[var(--mk-button-tone-active)]',
  ].join(' '),
  outlined: [
    'border-[color:var(--mk-button-tone-border)]',
    'bg-[var(--mh-semantic-color-surface)]',
    'text-[color:var(--mk-button-tone-text)]',
    '[box-shadow:inset_0_1px_0_rgb(255_255_255_/_16%),0_1px_2px_rgb(0_0_0_/_5%)]',
    'interactable:hover:border-[color:var(--mk-button-tone)]',
    'interactable:hover:bg-[var(--mk-button-tone-subtle-hover)]',
    'interactable:hover:text-[color:var(--mk-button-tone-on-subtle)]',
    'interactable:active:bg-[var(--mk-button-tone-subtle-active)]',
    'interactable:active:text-[color:var(--mk-button-tone-on-subtle)]',
  ].join(' '),
  filled: [
    'border-[color:var(--mk-button-tone-subtle)]',
    'bg-[var(--mk-button-tone-subtle)]',
    'text-[color:var(--mk-button-tone-on-subtle)]',
    '[box-shadow:none]',
    'interactable:hover:border-[color:var(--mk-button-tone-subtle-hover)]',
    'interactable:hover:bg-[var(--mk-button-tone-subtle-hover)]',
    'interactable:hover:text-[color:var(--mk-button-tone-on-subtle)]',
    'interactable:active:border-[color:var(--mk-button-tone-subtle-active)]',
    'interactable:active:bg-[var(--mk-button-tone-subtle-active)]',
  ].join(' '),
  text: [
    'border-transparent bg-transparent text-[color:var(--mk-button-tone-text)] [box-shadow:none]',
    'interactable:hover:bg-[var(--mk-button-tone-subtle-hover)]',
    'interactable:hover:text-[color:var(--mk-button-tone-on-subtle)]',
    'interactable:active:bg-[var(--mk-button-tone-subtle-active)]',
    'interactable:active:text-[color:var(--mk-button-tone-on-subtle)]',
  ].join(' '),
} satisfies Record<(typeof BUTTON_VARIANTS)[number], string>

const BUTTON_SIZE_CLASSES = {
  sm: [
    'min-h-[max(40px,calc(var(--mk-button-height,38px)_-_2px))]',
    'px-[max(8px,calc(var(--mk-button-padding-inline,13px)_-_1px))]',
    'text-[14px]',
    'sm:min-h-[max(36px,calc(var(--mk-button-height,38px)_-_2px))]',
    'sm:px-[max(8px,calc(var(--mk-button-padding-inline,13px)_-_3px))]',
    'sm:text-[13px]',
    '[@media(pointer:coarse)]:min-h-11',
  ].join(' '),
  md: [
    'min-h-[max(44px,var(--mk-button-height,38px))]',
    'px-[calc(var(--mk-button-padding-inline,13px)_+_2px)]',
    'text-[15px]',
    'sm:min-h-[max(36px,var(--mk-button-height,38px))]',
    'sm:px-[var(--mk-button-padding-inline,13px)]',
    'sm:text-[14px]',
    '[@media(pointer:coarse)]:min-h-11',
  ].join(' '),
  lg: [
    'min-h-[max(48px,calc(var(--mk-button-height,38px)_+_4px))]',
    'px-[calc(var(--mk-button-padding-inline,13px)_+_5px)]',
    'text-[16px]',
    'sm:min-h-[max(40px,calc(var(--mk-button-height,38px)_+_4px))]',
    'sm:px-[calc(var(--mk-button-padding-inline,13px)_+_3px)]',
    'sm:text-[15px]',
    '[@media(pointer:coarse)]:min-h-12',
  ].join(' '),
} satisfies Record<(typeof BUTTON_SIZES)[number], string>

export const buttonVariants = cva(
  [
    `${BUTTON_CLASSES.root} relative inline-flex min-w-0 items-center justify-center gap-2`,
    UI_FONT_VARIANTS,
    'cursor-pointer border',
    'rounded-[var(--mk-button-radius,var(--mh-global-radius-base,8px))]',
    '[font-weight:var(--mk-button-font-weight,600)] [line-height:20px] tracking-[-0.008em]',
    '[transition:background-color_120ms_ease,border-color_120ms_ease,box-shadow_120ms_ease,color_120ms_ease,transform_80ms_ease]',
    'interactable:active:translate-y-px',
    'data-focus-visible:outline-2 data-focus-visible:outline-[var(--mh-semantic-color-focus-ring)]',
    'data-focus-visible:outline-offset-2 data-focus-visible:shadow-[0_0_0_4px_var(--mk-control-ring)]',
    'data-disabled:pointer-events-none data-disabled:cursor-not-allowed data-disabled:opacity-50',
    'disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50',
    'data-pending:cursor-progress motion-reduce:duration-[1ms]',
    'forced-colors:border-[ButtonText] forced-colors:data-focus-visible:outline-[Highlight]',
    'forced-colors:disabled:text-[GrayText]',
  ],
  {
    variants: {
      color: BUTTON_COLOR_VARIANTS,
      variant: BUTTON_VARIANT_CLASSES,
      size: BUTTON_SIZE_CLASSES,
    },
    defaultVariants: {
      color: 'neutral',
      variant: 'outlined',
      size: 'md',
    },
  },
)
