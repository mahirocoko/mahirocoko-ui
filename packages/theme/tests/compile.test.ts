import { describe, expect, it } from 'vitest'

import {
  compileInlineStyleString,
  compileTheme,
  compileThemeCss,
  compileThemeTypeScript,
  deriveDensityTokens,
  deriveSemanticTokens,
  resolveSemanticTokens,
} from '../src/compile.js'
import { componentRegistry, themeFixture } from './fixture.js'

describe('theme compilation', () => {
  it('derives deterministic and distinct light/dark semantic tokens', () => {
    const light = deriveSemanticTokens(themeFixture.seed, 'light')
    const dark = deriveSemanticTokens(themeFixture.seed, 'dark')

    expect(deriveSemanticTokens(themeFixture.seed, 'light')).toEqual(light)
    expect(light.colorBackground).not.toBe(dark.colorBackground)
    expect(light.colorText).not.toBe(dark.colorText)
  })

  it('derives complete and distinct interactive color roles', () => {
    for (const mode of ['light', 'dark'] as const) {
      const semantic = deriveSemanticTokens(themeFixture.seed, mode)
      for (const role of ['Neutral', 'Primary', 'Danger', 'Success', 'Info', 'Warning'] as const) {
        const base = semantic[`color${role}`]
        const hover = semantic[`color${role}Hover`]
        const active = semantic[`color${role}Active`]

        expect(new Set([base, hover, active]).size, `${mode} ${role} states`).toBe(3)
        expect(
          new Set([
            semantic[`color${role}Subtle`],
            semantic[`color${role}SubtleHover`],
            semantic[`color${role}SubtleActive`],
          ]).size,
          `${mode} ${role} subtle states`,
        ).toBe(3)
      }
    }
  })

  it('preserves eligible authored light-mode solids instead of darkening every seed', () => {
    const semantic = deriveSemanticTokens(
      {
        ...themeFixture.seed,
        primary: '#246BFD',
        danger: '#D52B3F',
        success: '#16875B',
        info: '#147EB3',
        warning: '#C27A00',
      },
      'light',
    )

    expect(semantic.colorPrimary).toBe('#246BFD')
    expect(semantic.colorDanger).toBe('#D52B3F')
    expect(semantic.colorSuccess).toBe('#16875B')
    expect(semantic.colorInfo).toBe('#147EB3')
    expect(semantic.colorWarning).toBe('#FEB255')
    expect(semantic.colorDangerText).toBe('#D52B3F')
    expect(semantic.colorOnDangerSubtle).toBe('#A60019')
  })

  it('keeps authored mode colors authoritative and derives only missing tokens', () => {
    const theme = {
      ...themeFixture,
      overrides: {
        semantic: {
          light: {
            colorPrimary: '#112233' as const,
            colorBackground: '#FAFAFA' as const,
          },
          dark: {
            colorPrimary: '#445566' as const,
          },
        },
      },
    }

    const generatedLight = deriveSemanticTokens(theme.seed, 'light')
    const light = resolveSemanticTokens(theme, 'light')
    const dark = resolveSemanticTokens(theme, 'dark')

    expect(light.colorPrimary).toBe('#112233')
    expect(light.colorBackground).toBe('#FAFAFA')
    expect(light.colorSurface).toBe(generatedLight.colorSurface)
    expect(dark.colorPrimary).toBe('#445566')
    expect(theme.overrides.semantic.light.colorPrimary).toBe('#112233')
  })

  it('preserves authored colors through CSS and TypeScript projection', () => {
    const theme = {
      ...themeFixture,
      overrides: {
        semantic: {
          dark: {
            colorPrimary: '#246BFD' as const,
            colorOnPrimary: '#FFFFFF' as const,
          },
        },
      },
    }

    expect(compileThemeCss(theme)).toContain('--mh-semantic-color-primary: #246BFD;')
    expect(compileThemeTypeScript(theme)).toContain('"colorPrimary": "#246BFD"')
    expect(theme.overrides.semantic.dark.colorPrimary).toBe('#246BFD')
  })

  it('derives compact density from the same base control height', () => {
    const comfortable = deriveDensityTokens(40, 'comfortable')
    const compact = deriveDensityTokens(40, 'compact')

    expect(comfortable.controlHeight).toBe('40px')
    expect(compact.controlHeight).toBe('34px')
    expect(deriveDensityTokens(40, 'compact')).toEqual(compact)
  })

  it('resolves component defaults and override precedence', () => {
    const resolved = compileTheme(
      {
        ...themeFixture,
        overrides: {
          components: {
            button: {
              base: { foreground: '#222222', height: '42px' },
              mode: { dark: { foreground: '#EEEEEE' } },
              density: { compact: { height: '30px' } },
            },
          },
        },
      },
      { mode: 'dark', density: 'compact', components: componentRegistry },
    )

    expect(resolved.components.button).toEqual({
      background: '#8870C0',
      foreground: '#EEEEEE',
      height: '30px',
    })
  })

  it('emits stable inline, CSS, and TypeScript projections', () => {
    const inline = compileInlineStyleString(themeFixture, {
      mode: 'light',
      density: 'comfortable',
      components: componentRegistry,
    })
    const css = compileThemeCss(themeFixture, componentRegistry)
    const typescript = compileThemeTypeScript(themeFixture)

    expect(inline).toBe(
      compileInlineStyleString(themeFixture, {
        mode: 'light',
        density: 'comfortable',
        components: componentRegistry,
      }),
    )
    expect(css).toBe(compileThemeCss(themeFixture, componentRegistry))
    expect(css).toContain('[data-mahiro-mode="light"][data-mahiro-density="comfortable"]')
    expect(css).toContain('--mh-component-button-background: #6750A4;')
    expect(typescript).toBe(compileThemeTypeScript(themeFixture))
    expect(typescript).toMatch(/^export const theme = /)
    expect(typescript).toMatch(/ as const\n$/)
  })
})
