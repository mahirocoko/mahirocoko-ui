export const UI_CLASS_RECIPES = {
  button: {
    root: 'mk-button',
    color: {
      neutral: 'mk-button-neutral',
      primary: 'mk-button-primary',
      danger: 'mk-button-danger',
    },
    variant: {
      solid: 'mk-button-solid',
      outlined: 'mk-button-outlined',
      filled: 'mk-button-filled',
      text: 'mk-button-text',
    },
    size: {
      sm: 'mk-button-sm',
      md: 'mk-button-md',
      lg: 'mk-button-lg',
    },
  },
  field: {
    root: 'mk-field',
    label: 'mk-field-label',
    description: 'mk-field-description',
    error: 'mk-field-error',
    inputFrame: 'mk-input-frame',
    input: 'mk-input',
    leading: 'mk-input-leading',
    trailing: 'mk-input-trailing',
  },
  select: {
    trigger: 'mk-select-trigger',
    popover: 'mk-select-popover',
    list: 'mk-select-list',
    option: 'mk-select-option',
  },
  dialog: {
    overlay: 'mk-dialog-overlay',
    content: 'mk-dialog-content',
    header: 'mk-dialog-header',
    title: 'mk-dialog-title',
    description: 'mk-dialog-description',
    body: 'mk-dialog-body',
    footer: 'mk-dialog-footer',
  },
} as const
