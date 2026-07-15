import type { ThemeDensity, ThemeDocument, ThemeMode } from '@mahirocoko/theme'

export type VisualCandidateId = 'a' | 'b' | 'c'

export interface VisualCandidateConfig {
  id: VisualCandidateId
  label: string
  mode: ThemeMode
  density: ThemeDensity
  theme: ThemeDocument
}

export const VISUAL_CANDIDATES: Record<VisualCandidateId, VisualCandidateConfig> = {
  a: {
    id: 'a',
    label: 'Candidate A',
    mode: 'light',
    density: 'compact',
    theme: {
      schemaVersion: 1,
      id: 'candidate-a',
      seed: {
        primary: '#2F6B57',
        neutral: '#67645E',
        danger: '#B42318',
        success: '#287A51',
        info: '#2474A6',
        warning: '#94601B',
        fontFamily:
          'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        fontFamilyMono:
          '"JetBrains Mono Variable", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
        fontSizeBase: 15,
        radiusBase: 6,
        controlHeight: 38,
      },
      overrides: {
        components: {
          button: {
            base: { fontWeight: '600', paddingInline: '13px' },
          },
          field: {
            base: { labelGap: '6px', paddingInline: '11px' },
          },
        },
      },
    },
  },
  b: {
    id: 'b',
    label: 'Candidate B',
    mode: 'dark',
    density: 'compact',
    theme: {
      schemaVersion: 1,
      id: 'candidate-b',
      seed: {
        primary: '#786FF2',
        neutral: '#666570',
        danger: '#D85C62',
        success: '#43A477',
        info: '#4E9BD8',
        warning: '#D49A4A',
        fontFamily:
          'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        fontFamilyMono:
          '"JetBrains Mono Variable", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
        fontSizeBase: 15,
        radiusBase: 9,
        controlHeight: 36,
      },
      overrides: {
        semantic: {
          dark: {
            colorBackground: '#101014',
            colorSurface: '#18181E',
            colorSurfaceMuted: '#202028',
            colorBorder: '#33333D',
            colorText: '#F2F2F5',
            colorTextMuted: '#A7A6B0',
          },
        },
        components: {
          button: {
            base: { fontWeight: '600', paddingInline: '12px' },
          },
          field: {
            base: { labelGap: '6px', paddingInline: '11px' },
          },
        },
      },
    },
  },
  c: {
    id: 'c',
    label: 'Candidate C',
    mode: 'light',
    density: 'comfortable',
    theme: {
      schemaVersion: 1,
      id: 'candidate-c',
      seed: {
        primary: '#1677FF',
        neutral: '#667085',
        danger: '#D4380D',
        success: '#389E64',
        info: '#1677FF',
        warning: '#D48806',
        fontFamily:
          'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        fontFamilyMono:
          '"JetBrains Mono Variable", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
        fontSizeBase: 16,
        radiusBase: 8,
        controlHeight: 40,
      },
      overrides: {
        components: {
          button: {
            base: { fontWeight: '500', paddingInline: '16px' },
          },
          field: {
            base: { labelGap: '8px', paddingInline: '12px' },
          },
        },
      },
    },
  },
}
