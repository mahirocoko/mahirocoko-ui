import type { ThemeDocument } from '@mahirocoko/theme'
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
