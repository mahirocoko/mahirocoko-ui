/** @vitest-environment jsdom */

import { describe, expect, it } from 'vitest'

import { applyThemeToElement } from '../src/runtime.js'
import { componentRegistry, themeFixture } from './fixture.js'

describe('theme runtime', () => {
  it('cleans stale variables on update and restores the root on dispose', () => {
    const root = document.createElement('div')
    root.setAttribute('data-mahiro-theme', 'before')
    root.style.setProperty('--mh-global-font-family', 'system-ui')

    const handle = applyThemeToElement(root, themeFixture, {
      mode: 'light',
      density: 'comfortable',
      components: componentRegistry,
    })
    expect(root.style.getPropertyValue('--mh-component-button-background')).toBe('#6750A4')
    expect(root.getAttribute('data-mahiro-theme')).toBe('test-theme')

    handle.update(themeFixture, { mode: 'dark', density: 'compact' })
    expect(root.style.getPropertyValue('--mh-component-button-background')).toBe('')
    expect(root.getAttribute('data-mahiro-mode')).toBe('dark')

    handle.dispose()
    expect(root.getAttribute('data-mahiro-theme')).toBe('before')
    expect(root.hasAttribute('data-mahiro-mode')).toBe(false)
    expect(root.style.getPropertyValue('--mh-global-font-family')).toBe('system-ui')
    expect(root.style.getPropertyValue('--mh-semantic-color-background')).toBe('')
  })
})
