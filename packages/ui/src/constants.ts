export const UI_CLASS_NAMES = {
  button: 'mk-button',
  field: 'mk-field',
  fieldLabel: 'mk-field-label',
  fieldDescription: 'mk-field-description',
  fieldError: 'mk-field-error',
  inputFrame: 'mk-input-frame',
  input: 'mk-input',
  inputLeading: 'mk-input-leading',
  inputTrailing: 'mk-input-trailing',
  selectTrigger: 'mk-select-trigger',
  selectPopover: 'mk-select-popover',
  selectList: 'mk-select-list',
  selectOption: 'mk-select-option',
  dialogOverlay: 'mk-dialog-overlay',
  dialogContent: 'mk-dialog-content',
  dialogHeader: 'mk-dialog-header',
  dialogTitle: 'mk-dialog-title',
  dialogDescription: 'mk-dialog-description',
  dialogBody: 'mk-dialog-body',
  dialogFooter: 'mk-dialog-footer',
} as const

export const UI_DATA_ATTRIBUTES = {
  disabled: 'data-disabled',
  invalid: 'data-invalid',
  pending: 'data-pending',
  open: 'data-open',
  selected: 'data-selected',
  highlighted: 'data-highlighted',
  focusVisible: 'data-focus-visible',
} as const

export type UIClassName = (typeof UI_CLASS_NAMES)[keyof typeof UI_CLASS_NAMES]
export type UIDataAttribute = (typeof UI_DATA_ATTRIBUTES)[keyof typeof UI_DATA_ATTRIBUTES]
