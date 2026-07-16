import {
  createComponentRegistry,
  defineComponentTheme,
  type ThemeDocument,
} from '@mahirocoko/theme'
import {
  DEFAULT_DARK_SEMANTIC_TOKENS,
  DEFAULT_LIGHT_SEMANTIC_TOKENS,
} from './default-semantic-palettes'

export const DEFAULT_THEME: ThemeDocument = {
  schemaVersion: 1,
  id: 'foundation-neutral',
  seed: {
    primary: '#246BFD',
    neutral: '#5E626B',
    danger: '#D52B3F',
    success: '#008854',
    info: '#0079C4',
    warning: '#C27A00',
    fontFamily:
      '"Geist Variable", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    fontFamilyMono:
      '"JetBrains Mono Variable", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
    fontSizeBase: 16,
    radiusBase: 8,
    controlHeight: 40,
  },
  overrides: {
    semantic: {
      light: DEFAULT_LIGHT_SEMANTIC_TOKENS,
      dark: DEFAULT_DARK_SEMANTIC_TOKENS,
    },
  },
}

const buttonTheme = defineComponentTheme({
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

const fieldTheme = defineComponentTheme({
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

export const UI_COMPONENT_THEMES = createComponentRegistry([buttonTheme, fieldTheme])
