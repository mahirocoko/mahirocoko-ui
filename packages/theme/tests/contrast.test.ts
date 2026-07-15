import { describe, expect, it } from 'vitest'

import { diagnoseThemeContrast } from '../src/contrast.js'
import { componentRegistry, themeFixture } from './fixture.js'

describe('contrast diagnostics', () => {
  it('reports semantic and metadata-defined component pairs', () => {
    const diagnostics = diagnoseThemeContrast(themeFixture, {
      mode: 'light',
      density: 'comfortable',
      components: componentRegistry,
    })

    expect(diagnostics.some(({ source }) => source === 'semantic')).toBe(true)
    expect(diagnostics).toContainEqual(
      expect.objectContaining({
        id: 'button-label',
        source: 'component',
        componentId: 'button',
        passes: true,
      }),
    )
  })

  it('reports inaccessible overrides without rewriting them', () => {
    const theme = {
      ...themeFixture,
      overrides: {
        semantic: {
          light: {
            colorText: '#FFFFFF' as const,
            colorBackground: '#FFFFFF' as const,
          },
        },
      },
    }
    const diagnostics = diagnoseThemeContrast(theme, {
      mode: 'light',
      density: 'comfortable',
    })

    expect(diagnostics.find(({ id }) => id === 'text-on-background')).toEqual(
      expect.objectContaining({ foreground: '#FFFFFF', background: '#FFFFFF', passes: false }),
    )
    expect(theme.overrides.semantic.light.colorText).toBe('#FFFFFF')
  })

  it('passes every generated usage role in both modes for the canonical fixture', () => {
    for (const mode of ['light', 'dark'] as const) {
      const diagnostics = diagnoseThemeContrast(themeFixture, {
        mode,
        density: 'comfortable',
      })

      expect(
        diagnostics.filter(({ passes }) => !passes),
        `${mode} generated contrast findings`,
      ).toEqual([])
    }
  })

  it('keeps representative custom hue seeds accessible after role derivation', () => {
    const representativeSeeds = [
      '#D52B3F',
      '#D86616',
      '#D5A400',
      '#77A800',
      '#16875B',
      '#008A9A',
      '#246BFD',
      '#7048D7',
      '#C13B98',
    ] as const

    for (const color of representativeSeeds) {
      const theme = {
        ...themeFixture,
        seed: {
          ...themeFixture.seed,
          primary: color,
          danger: color,
          success: color,
          info: color,
          warning: color,
        },
      }
      for (const mode of ['light', 'dark'] as const) {
        const findings = diagnoseThemeContrast(theme, {
          mode,
          density: 'comfortable',
        }).filter(({ passes }) => !passes)

        expect(findings, `${color} ${mode}`).toEqual([])
      }
    }
  })
})
