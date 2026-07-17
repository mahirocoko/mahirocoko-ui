import { compileTheme, diagnoseThemeContrast, SEMANTIC_TOKEN_NAMES } from '@mahirocoko/theme'
import { describe, expect, it } from 'vitest'
import { DEFAULT_THEME, UI_COMPONENT_THEMES } from '../src'

describe('default semantic mode palettes', () => {
  it('rebinds UI aliases for explicitly scoped theme roots', async () => {
    const stylesheet = await readFile(resolve(process.cwd(), 'src/theme/styles.css'), 'utf8')

    expect(stylesheet).toMatch(/^:root,\n\[data-mahiro-theme\] \{/)
  })

  it('authors every light and dark semantic color explicitly', () => {
    for (const mode of ['light', 'dark'] as const) {
      const authored = DEFAULT_THEME.overrides?.semantic?.[mode]

      expect(Object.keys(authored ?? {})).toHaveLength(SEMANTIC_TOKEN_NAMES.length)
      for (const token of SEMANTIC_TOKEN_NAMES) expect(authored?.[token]).toMatch(/^#[0-9A-F]{6}$/)
    }
  })

  it('preserves selected solid colors across modes without compiler correction', () => {
    const light = compileTheme(DEFAULT_THEME, {
      mode: 'light',
      density: 'comfortable',
      components: UI_COMPONENT_THEMES,
    })
    const dark = compileTheme(DEFAULT_THEME, {
      mode: 'dark',
      density: 'comfortable',
      components: UI_COMPONENT_THEMES,
    })

    const seedByRole = {
      Primary: DEFAULT_THEME.seed.primary,
      Neutral: DEFAULT_THEME.seed.neutral,
      Danger: DEFAULT_THEME.seed.danger,
      Success: DEFAULT_THEME.seed.success,
      Info: DEFAULT_THEME.seed.info,
      Warning: DEFAULT_THEME.seed.warning,
    } as const

    for (const role of Object.keys(seedByRole) as Array<keyof typeof seedByRole>) {
      expect(light.semantic[`color${role}`]).toBe(dark.semantic[`color${role}`])
      expect(dark.semantic[`color${role}`]).toBe(seedByRole[role])
    }
  })

  it('reports zero findings for both authored default palettes', () => {
    for (const mode of ['light', 'dark'] as const) {
      const findings = diagnoseThemeContrast(DEFAULT_THEME, {
        mode,
        density: 'comfortable',
        components: UI_COMPONENT_THEMES,
      }).filter(({ passes }) => !passes)

      expect(findings, mode).toEqual([])
    }
  })
})

import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
