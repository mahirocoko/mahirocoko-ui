import { defineComponentTheme } from '@mahirocoko/theme'

export const FIELD_THEME = defineComponentTheme({
  id: 'field',
  tokens: {
    height: { kind: 'dimension', description: 'Input and Select control height.' },
    paddingInline: { kind: 'dimension', description: 'Inline field control padding.' },
    radius: { kind: 'dimension', description: 'Field control corner radius.' },
    labelGap: { kind: 'dimension', description: 'Gap between label and control.' },
    background: { kind: 'color', description: 'Field control background.' },
    foreground: { kind: 'color', description: 'Field control foreground.' },
    border: { kind: 'color', description: 'Field control border.' },
  },
  defaults: {
    base: {
      height: 'var(--mh-density-control-height)',
      paddingInline: 'var(--mh-density-control-padding-inline)',
      radius: 'var(--mh-global-radius-base)',
      labelGap: '8px',
      background: 'var(--mh-semantic-color-surface)',
      foreground: 'var(--mh-semantic-color-text)',
      border: 'var(--mh-semantic-color-border)',
    },
    density: {
      compact: {
        labelGap: '6px',
      },
    },
  },
  metadata: {
    label: 'Field',
    description: 'Shared field label, support text, and control geometry.',
  },
})
