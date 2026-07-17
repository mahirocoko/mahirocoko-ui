import { defineComponentTheme } from '@mahirocoko/theme'

export const BUTTON_THEME = defineComponentTheme({
  id: 'button',
  tokens: {
    height: { kind: 'dimension', description: 'Default button control height.' },
    paddingInline: { kind: 'dimension', description: 'Inline button padding.' },
    radius: { kind: 'dimension', description: 'Button corner radius.' },
    fontWeight: { kind: 'font', description: 'Button label weight.' },
  },
  defaults: {
    base: {
      height: 'calc(var(--mh-density-control-height) - 2px)',
      paddingInline: 'calc(var(--mh-density-control-padding-inline) - 2px)',
      radius: 'var(--mh-global-radius-base)',
      fontWeight: '600',
    },
  },
  metadata: {
    label: 'Button',
    description: 'Shared action geometry; color and emphasis resolve from semantic roles.',
  },
})
