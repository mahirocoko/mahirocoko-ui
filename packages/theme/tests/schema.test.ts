import { describe, expect, it } from 'vitest'

import {
  parseThemeDocument,
  parseThemeJson,
  resetThemeOverride,
  stringifyThemeDocument,
  ThemeParseError,
} from '../src/schema.js'
import { themeFixture } from './fixture.js'

describe('theme schema', () => {
  it('parses strict input and emits canonical JSON', () => {
    const parsed = parseThemeDocument({
      ...themeFixture,
      overrides: {
        components: {
          button: {
            mode: { light: { foreground: '#111111', removed: null } },
            base: { background: '#FFFFFF' },
          },
        },
      },
    })

    const output = stringifyThemeDocument(parsed)
    expect(output).toBe(stringifyThemeDocument(parseThemeJson(output)))
    expect(output).not.toContain('removed')
    expect(output.indexOf('"base"')).toBeLessThan(output.indexOf('"mode"'))
  })

  it('rejects unknown properties and non-opaque colors with a useful path', () => {
    expect(() => parseThemeDocument({ ...themeFixture, extra: true })).toThrow(ThemeParseError)
    expect(() =>
      parseThemeDocument({
        ...themeFixture,
        seed: { ...themeFixture.seed, primary: '#6750A480' },
      }),
    ).toThrow('$.seed.primary')
  })

  it('resets an override to its inherited value without mutating the source', () => {
    const source = parseThemeDocument({
      ...themeFixture,
      overrides: {
        components: {
          button: { mode: { light: { foreground: '#111111' } } },
        },
      },
    })
    const reset = resetThemeOverride(source, {
      kind: 'component',
      componentId: 'button',
      layer: 'mode',
      variant: 'light',
      token: 'foreground',
    })

    expect(source.overrides?.components?.button.mode?.light?.foreground).toBe('#111111')
    expect(reset.overrides).toBeUndefined()
  })
})
