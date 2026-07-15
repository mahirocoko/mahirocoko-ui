/** @vitest-environment jsdom */

import { render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { ThemeProvider, useTheme } from '../src/react.js'
import { themeFixture } from './fixture.js'

function Consumer() {
  const theme = useTheme()
  return <span>{`${theme.mode}/${theme.density}`}</span>
}

describe('React theme integration', () => {
  it('provides resolved tokens and applies only to the explicit root', async () => {
    const root = document.createElement('main')
    document.body.append(root)

    const result = render(
      <ThemeProvider root={root} theme={themeFixture} mode="light" density="comfortable">
        <Consumer />
      </ThemeProvider>,
    )

    expect(screen.getByText('light/comfortable')).toBeTruthy()
    await waitFor(() => expect(root.getAttribute('data-mahiro-theme')).toBe('test-theme'))
    expect(document.documentElement.hasAttribute('data-mahiro-theme')).toBe(false)

    result.rerender(
      <ThemeProvider root={root} theme={themeFixture} mode="dark" density="compact">
        <Consumer />
      </ThemeProvider>,
    )
    await waitFor(() => expect(root.getAttribute('data-mahiro-mode')).toBe('dark'))
    expect(screen.getByText('dark/compact')).toBeTruthy()

    result.unmount()
    expect(root.hasAttribute('data-mahiro-theme')).toBe(false)
  })

  it('fails clearly when the hook is outside the provider', () => {
    expect(() => render(<Consumer />)).toThrow('useTheme must be used within a ThemeProvider')
  })
})
