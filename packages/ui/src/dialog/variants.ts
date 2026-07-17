import { UI_FONT_VARIANTS } from '../shared/variants'
import { DIALOG_CLASSES } from './classes'

export const DIALOG_VARIANTS = {
  overlay: [
    DIALOG_CLASSES.overlay,
    'fixed inset-0 z-[var(--mk-dialog-overlay-z,60)] bg-[var(--mk-overlay-bg)] opacity-100',
    'backdrop-blur-[2px] [transition:opacity_160ms_ease] motion-reduce:duration-[1ms]',
    'data-[starting-style]:opacity-0 data-[ending-style]:opacity-0',
  ].join(' '),
  viewport: [
    DIALOG_CLASSES.viewport,
    'fixed inset-0 z-[var(--mk-dialog-content-z,70)] flex items-end justify-center',
    'px-[10px] pt-[10px] sm:items-center sm:p-6',
  ].join(' '),
  content: [
    DIALOG_CLASSES.content,
    UI_FONT_VARIANTS,
    'relative top-auto left-auto flex w-[min(100%,var(--mk-dialog-width,32rem))] flex-col gap-0',
    'max-h-[calc(100dvh-20px)] overflow-hidden p-0 sm:max-h-[calc(100dvh-48px)]',
    'rounded-[calc(var(--ds-radius-lg)+4px)_calc(var(--ds-radius-lg)+4px)_0_0]',
    'border border-[color:var(--ds-color-border)] bg-[var(--ds-color-surface)]',
    'text-[color:var(--ds-color-text)] shadow-[var(--mk-overlay-shadow)] opacity-100',
    '[transition:opacity_160ms_ease,transform_180ms_cubic-bezier(0.2,0.8,0.2,1)]',
    'motion-reduce:duration-[1ms]',
    'data-[starting-style]:translate-y-[14px] data-[starting-style]:opacity-0',
    'data-[ending-style]:translate-y-[14px] data-[ending-style]:opacity-0',
    'sm:rounded-[calc(var(--ds-radius-lg)+4px)]',
    'sm:data-[starting-style]:translate-y-1 sm:data-[starting-style]:scale-[0.985]',
    'sm:data-[ending-style]:translate-y-1 sm:data-[ending-style]:scale-[0.985]',
    'forced-colors:border-[ButtonText]',
  ].join(' '),
  header: `${DIALOG_CLASSES.header} relative grid gap-[5px] px-[22px] pt-[22px] pb-[14px] pe-14 sm:px-6 sm:pt-6 sm:pb-[14px] sm:pe-[60px]`,
  title: `${DIALOG_CLASSES.title} m-0 text-balance text-[19px] leading-[26px] tracking-[-0.018em] [font-weight:650]`,
  description: `${DIALOG_CLASSES.description} m-0 text-pretty text-[14px] leading-[21px] text-[color:var(--ds-color-text-muted)]`,
  close: [
    DIALOG_CLASSES.close,
    'absolute top-[14px] right-[14px] grid size-[34px] place-items-center',
    'rounded-[var(--ds-radius-md)] border border-transparent bg-transparent',
    'text-[color:var(--ds-color-text-muted)] hover:bg-[var(--ds-color-surface-subtle)]',
    'hover:text-[color:var(--ds-color-text)] focus-visible:outline-2',
    'focus-visible:outline-[var(--ds-color-focus)] focus-visible:outline-offset-2',
    'forced-colors:focus-visible:outline-[Highlight] [&>svg]:size-[17px]',
  ].join(' '),
  body: [
    DIALOG_CLASSES.body,
    'min-h-0 overflow-y-auto px-[22px] pt-1 pb-5 text-[15px] leading-[23px]',
    'sm:px-6 sm:pt-1 sm:pb-6 sm:text-[14px] sm:leading-[22px]',
    '[&>:first-child]:mt-0 [&>:last-child]:mb-0',
  ].join(' '),
  footer: [
    DIALOG_CLASSES.footer,
    'flex flex-col gap-[9px] border-t border-[color:var(--ds-color-border)]',
    'px-[18px] pt-[14px] pb-[max(14px,env(safe-area-inset-bottom))]',
    'bg-[color-mix(in_oklab,var(--ds-color-surface-subtle)_45%,var(--ds-color-surface))]',
    '[&>.mk-button]:w-full sm:flex-row sm:justify-end sm:px-5 sm:py-[14px]',
    'sm:[&>.mk-button]:w-auto',
  ].join(' '),
} as const
