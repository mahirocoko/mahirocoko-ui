import { describe, expect, it } from 'vitest'

import { themeFixture } from './fixture.js'

describe('SSR import boundaries', () => {
  it('imports the package root and compiler without window or document', async () => {
    expect('window' in globalThis).toBe(false)
    expect('document' in globalThis).toBe(false)

    const root = await import('../src/index.js')
    const compiler = await import('../src/compile.js')

    expect(root.parseThemeDocument(themeFixture)).toEqual(themeFixture)
    expect(compiler.compileTheme(themeFixture, { mode: 'dark', density: 'compact' }).mode).toBe(
      'dark',
    )
  })
})
