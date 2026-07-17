import { FIELD_CLASSES } from '../field/classes'
import { UI_FONT_VARIANTS } from '../shared/variants'

export const TEXT_FIELD_SLOT_VARIANTS = {
  inputFrame: [
    FIELD_CLASSES.inputFrame,
    'flex items-center gap-2 px-[13px]',
    'has-[.mk-input:not(:disabled):hover]:border-[color:var(--mk-control-border-hover)]',
  ].join(' '),
  input: [
    FIELD_CLASSES.input,
    UI_FONT_VARIANTS,
    'min-h-[42px] w-full min-w-0 flex-1 border-0 bg-transparent p-0',
    'text-[16px] leading-[22px] text-[color:var(--ds-color-text)] outline-none',
    'placeholder:text-[color:var(--ds-color-text-muted)] placeholder:opacity-[0.82]',
    'sm:min-h-9 sm:text-[14px] sm:leading-5',
  ].join(' '),
  leading: `${FIELD_CLASSES.leading} inline-flex items-center text-[14px] leading-5 text-[color:var(--ds-color-text-muted)]`,
  trailing: `${FIELD_CLASSES.trailing} inline-flex items-center text-[14px] leading-5 text-[color:var(--ds-color-text-muted)]`,
} as const
