import { createComponentRegistry, defineComponentTheme, type ThemeDocument } from '../src/index.js'

export const themeFixture: ThemeDocument = {
  schemaVersion: 1,
  id: 'test-theme',
  seed: {
    primary: '#6750A4',
    neutral: '#5F5F66',
    danger: '#B3261E',
    success: '#2E7D32',
    info: '#1565C0',
    warning: '#A05A00',
    fontFamily: 'Inter, sans-serif',
    fontFamilyMono: 'JetBrains Mono, monospace',
    fontSizeBase: 16,
    radiusBase: 8,
    controlHeight: 40,
  },
}

export const buttonDefinition = defineComponentTheme({
  id: 'button',
  tokens: {
    foreground: { description: 'Button text color', kind: 'color' },
    background: { description: 'Button background color', kind: 'color' },
    height: { description: 'Button height', kind: 'dimension' },
  },
  defaults: {
    base: {
      foreground: '#FFFFFF',
      background: '#6750A4',
      height: '40px',
    },
    mode: {
      dark: { background: '#8870C0' },
    },
    density: {
      compact: { height: '34px' },
    },
  },
  metadata: {
    label: 'Button',
    contrastPairs: [
      {
        id: 'button-label',
        foreground: 'foreground',
        background: 'background',
      },
    ],
  },
})

export const componentRegistry = createComponentRegistry([buttonDefinition])
