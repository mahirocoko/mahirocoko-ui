import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

test.describe('SSR and framework form', () => {
  test('renders useful settings HTML before hydration', async ({ request }) => {
    const response = await request.get('/workspace/settings')
    const html = await response.text()

    expect(response.ok()).toBe(true)
    expect(html).toContain('Workspace name')
    expect(html).toContain('name="workspaceName"')
    expect(html).toContain('name="language"')
    expect(html).toContain('<form')
  })

  test('hydrates without browser errors and reports route validation', async ({ page }) => {
    const errors: string[] = []
    page.on('console', (message) => {
      const text = message.text()
      const expectedValidationResponse =
        text.includes('Failed to load resource') && text.includes('400')
      if (message.type() === 'error' && !expectedValidationResponse) errors.push(text)
    })
    page.on('pageerror', (error) => errors.push(error.message))

    await page.goto('/workspace/settings')
    const name = page.getByRole('textbox', { name: 'Workspace name' })
    await name.fill('x')
    await page.getByRole('button', { name: 'Save changes' }).click()

    await expect(page.getByText('Use at least three characters.')).toBeVisible()
    await expect(name).toBeFocused()
    expect(errors).toEqual([])
  })

  test('exposes and completes the pending save state', async ({ page }) => {
    await page.goto('/workspace/settings')
    const save = page.getByRole('button', { name: 'Save changes' })
    await save.click()

    const pending = page.getByRole('button', { name: 'Saving…' })
    await expect(pending).toBeVisible()
    await expect(pending).toBeFocused()
    await expect(page.getByText('Workspace settings passed the route action.')).toBeVisible()
  })
})

test.describe('owned interaction contract', () => {
  test('selects with the keyboard and restores trigger focus', async ({ page }) => {
    await page.goto('/contract-lab')
    const trigger = page.locator('.mk-select-trigger').first()
    await trigger.focus()
    await trigger.press('ArrowDown')
    await expect(page.getByRole('listbox')).toBeVisible()
    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('Enter')

    await expect(trigger).toBeFocused()
    await expect(trigger).toContainText('Beta workspace')
  })

  test('keeps read-only Select focusable, closed, and unchanged', async ({ page }) => {
    await page.goto('/contract-lab')
    const trigger = page.locator('.mk-select-trigger').nth(1)
    await trigger.focus()
    await expect(trigger).toBeFocused()
    await trigger.click()
    await expect(page.getByRole('listbox')).toHaveCount(0)
    await expect(trigger).toContainText('Beta workspace')
  })

  test('contains dialog focus, closes with Escape, and restores focus', async ({ page }) => {
    await page.goto('/workspace/settings')
    const trigger = page.getByRole('button', { name: 'Delete workspace' }).first()
    await trigger.click()

    const dialog = page.getByRole('dialog', { name: 'Delete this workspace?' })
    await expect(dialog).toBeVisible()
    await expect(dialog.locator('button button')).toHaveCount(0)
    await expect
      .poll(() => dialog.evaluate((element) => element.contains(document.activeElement)))
      .toBe(true)

    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
    await expect(trigger).toBeFocused()
  })

  test('honors non-dismissible Dialog policy', async ({ page }) => {
    await page.goto('/contract-lab')
    await page.getByRole('button', { name: 'Open locked dialog' }).click()
    const dialog = page.getByRole('dialog', { name: 'Non-dismissible dialog' })
    await page.keyboard.press('Escape')
    await expect(dialog).toBeVisible()
    await page.getByRole('button', { name: 'Close explicitly' }).click()
    await expect(dialog).toBeHidden()
  })
})

test.describe('theme engine', () => {
  test('applies global seeds and density at the app root', async ({ page }) => {
    await page.goto('/theme-editor')
    const root = page.locator('html')
    const familyButtonHeight = await page
      .getByRole('button', { name: 'Blue' })
      .evaluate((element) => element.getBoundingClientRect().height)
    expect(familyButtonHeight).toBeGreaterThanOrEqual(
      (page.viewportSize()?.width ?? 0) <= 680 ? 44 : 36,
    )
    const original = await root.evaluate((element) =>
      getComputedStyle(element).getPropertyValue('--mh-semantic-color-primary'),
    )

    await page.getByRole('button', { name: 'Violet' }).click()
    await expect(page.getByRole('button', { name: 'Violet' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    await expect
      .poll(() =>
        root.evaluate((element) =>
          getComputedStyle(element).getPropertyValue('--mh-semantic-color-primary'),
        ),
      )
      .not.toBe(original)

    for (const family of [
      'Blue',
      'Indigo',
      'Violet',
      'Cyan',
      'Emerald',
      'Green',
      'Orange',
      'Rose',
    ]) {
      await page.getByRole('button', { name: family }).click()
      await expect(page.getByText('0 contrast findings')).toBeVisible()
    }
    for (const family of ['Gray', 'Zinc', 'Slate', 'Neutral', 'Stone']) {
      await page.getByRole('button', { name: family }).click()
      await expect(page.getByText('0 contrast findings')).toBeVisible()
    }

    await page.getByText('Advanced Hex', { exact: true }).click()
    await page.locator('.editor-advanced-colors').getByLabel('Primary').fill('#7a3ee6')
    await expect(page.getByText(/Custom · #7A3EE6/i)).toBeVisible()

    const densityTrigger = page.locator('.mk-select-trigger').filter({ hasText: 'Comfortable' })
    await densityTrigger.click()
    await page.getByRole('option', { name: 'Compact' }).click()
    await expect(root).toHaveAttribute('data-mahiro-density', 'compact')

    await page.getByRole('textbox', { name: 'Button inline padding' }).fill('20px')
    const expectedPadding = (page.viewportSize()?.width ?? 0) <= 680 ? '22px' : '20px'
    await expect(page.getByRole('button', { name: 'Save changes' })).toHaveCSS(
      'padding-left',
      expectedPadding,
    )
  })

  test('renders canonical export and contrast diagnostics', async ({ page }) => {
    await page.goto('/theme-editor')
    await expect(page.getByText('Canonical export')).toBeVisible()
    await expect(page.getByRole('textbox', { name: 'Canonical JSON theme' })).toHaveValue(
      /"schemaVersion": 1/,
    )
    await expect(page.locator('.diagnostic-list > div')).not.toHaveCount(0)
  })
})

test.describe('accessibility and environment', () => {
  test('has no automated accessibility violations on primary surfaces', async ({ page }) => {
    for (const path of [
      '/workspace/settings',
      '/contract-lab',
      '/theme-editor',
      '/specimen',
      '/docs',
    ]) {
      await page.goto(path)
      const results = await new AxeBuilder({ page }).analyze()
      expect(results.violations, path).toEqual([])
    }
  })

  test('keeps transitions effectively disabled with reduced motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/contract-lab')
    await page.getByRole('button', { name: 'Open dialog' }).click()
    const duration = await page
      .getByRole('dialog', { name: 'Foundation dialog' })
      .evaluate((element) => getComputedStyle(element).transitionDuration)
    expect(['0s', '0.001s']).toContain(duration)
  })

  test('retains visible boundaries in forced colors', async ({ page, browserName }) => {
    test.skip(browserName !== 'chromium', 'Forced-colors emulation is a Chromium gate.')
    await page.emulateMedia({ forcedColors: 'active' })
    await page.goto('/workspace/settings')
    const input = page.getByRole('textbox', { name: 'Workspace name' })
    await input.focus()
    await expect(input).toBeFocused()
    await expect(page.locator('.mk-input-frame')).toBeVisible()
    await expect(page.getByRole('button', { name: 'Save changes' })).toBeVisible()
  })
})

test.describe('component quality specimen', () => {
  test('proves responsive geometry, complete states, overlays, and theme mode', async ({
    page,
  }) => {
    await page.goto('/specimen')

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    )
    expect(overflow).toBe(0)

    const matrix = page.locator('.specimen-button-matrix')
    await expect(page.locator('.specimen-palette-card')).toHaveCount(6)
    await expect(matrix.locator('.mk-button')).toHaveCount(12)
    for (const color of ['neutral', 'primary', 'danger']) {
      for (const variant of ['solid', 'outlined', 'filled', 'text']) {
        await expect(
          matrix.locator(`.mk-button[data-color="${color}"][data-variant="${variant}"]`),
        ).toBeVisible()
      }
    }
    const primaryStates = await matrix
      .locator('.mk-button[data-color="primary"][data-variant="solid"]')
      .evaluate((element) => {
        const style = getComputedStyle(element)
        return [
          style.getPropertyValue('--mk-button-tone').trim(),
          style.getPropertyValue('--mk-button-tone-hover').trim(),
          style.getPropertyValue('--mk-button-tone-active').trim(),
        ]
      })
    expect(new Set(primaryStates).size).toBe(3)
    const primaryFilled = matrix.locator('.mk-button[data-color="primary"][data-variant="filled"]')
    const filledColors = async () =>
      primaryFilled.evaluate((element) => {
        const style = getComputedStyle(element)
        return {
          background: style.backgroundColor,
          border: style.borderTopColor,
        }
      })
    const defaultFilledColors = await filledColors()
    expect(defaultFilledColors.background).toBe(defaultFilledColors.border)
    await primaryFilled.hover()
    await page.waitForTimeout(140)
    const hoveredFilledColors = await filledColors()
    expect(hoveredFilledColors.background).toBe(hoveredFilledColors.border)

    const input = page.getByRole('textbox', { name: 'Display name' })
    const geometry = await input.evaluate((element) => {
      const style = getComputedStyle(element)
      return {
        height: element.getBoundingClientRect().height,
        fontSize: Number.parseFloat(style.fontSize),
      }
    })
    if ((page.viewportSize()?.width ?? 0) <= 680) {
      expect(geometry.height).toBeGreaterThanOrEqual(42)
      expect(geometry.fontSize).toBeGreaterThanOrEqual(16)
    } else {
      expect(geometry.height).toBeGreaterThanOrEqual(36)
      expect(geometry.fontSize).toBeGreaterThanOrEqual(14)
    }

    const pending = page.getByRole('button', { name: 'Saving changes' })
    await expect(pending).toHaveAttribute('aria-busy', 'true')
    await expect(pending).toHaveCSS('opacity', '1')
    await expect(pending.locator('.mk-button-spinner')).toBeVisible()
    await pending.focus()
    await expect(pending).toBeFocused()

    const invalid = page.getByRole('textbox', { name: 'Workspace handle' })
    await expect(invalid).toHaveAttribute('aria-invalid', 'true')
    await expect(invalid).toHaveAccessibleDescription(/already reserved/i)

    const select = page.locator('.mk-select-trigger').first()
    await select.click()
    await expect(page.getByRole('option', { name: /TanStack Start/ })).toBeVisible()
    const selectPopover = page.locator('.mk-select-popover[data-open]')
    await expect(selectPopover).not.toHaveAttribute('data-starting-style', '')
    await expect(selectPopover).toHaveCSS('opacity', '1')
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
    await page.keyboard.press('Escape')
    await expect(select).toBeFocused()

    await page.getByRole('button', { name: 'Open dialog' }).click()
    const dialog = page.getByRole('dialog', { name: 'Create a component recipe' })
    await expect(dialog).toBeVisible()
    await expect(dialog).not.toHaveAttribute('data-starting-style', '')
    await expect(dialog).toHaveCSS('opacity', '1')
    await expect(dialog).toHaveCSS('transform', 'none')
    await expect(page.getByRole('textbox', { name: 'Recipe name' })).toBeFocused()
    expect(
      (await new AxeBuilder({ page }).exclude('[data-base-ui-focus-guard]').analyze()).violations,
    ).toEqual([])
    await page.keyboard.press('Escape')
    await expect(dialog).not.toBeVisible()
    await expect(page.getByRole('button', { name: 'Open dialog' })).toBeFocused()

    await page.getByRole('button', { name: 'Open long dialog' }).click()
    const longDialog = page.getByRole('dialog', { name: 'Review generated theme tokens' })
    await expect(longDialog).not.toHaveAttribute('data-starting-style', '')
    await expect(longDialog).toHaveCSS('opacity', '1')
    const bodyScroll = await longDialog.locator('.mk-dialog-body').evaluate((element) => ({
      clientHeight: element.clientHeight,
      scrollHeight: element.scrollHeight,
    }))
    expect(bodyScroll.scrollHeight).toBeGreaterThan(bodyScroll.clientHeight)
    await expect(longDialog.getByRole('button', { name: 'Apply tokens' })).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(longDialog).not.toBeVisible()

    await page.getByRole('button', { name: 'Dark preview' }).click()
    await expect(page.locator('html')).toHaveAttribute('data-mahiro-mode', 'dark')
    await page.waitForTimeout(180)
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])

    await page.setViewportSize({ width: 320, height: 720 })
    await page.goto('/specimen')
    const narrowOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    )
    expect(narrowOverflow).toBe(0)
    const firstIndexLink = page.getByRole('link', { name: 'Type' })
    expect(
      await firstIndexLink.evaluate((element) => element.getBoundingClientRect().height),
    ).toBeGreaterThanOrEqual(44)
    await expect(
      page.locator('.specimen-button-matrix-row').first().locator('.mk-button'),
    ).toHaveCount(4)
  })
})

test.describe('visual candidate isolation', () => {
  test('keeps matched candidates functional, accessible, and width-safe', async ({ page }) => {
    for (const id of ['a', 'b', 'c']) {
      await page.goto(`/visual/${id}`)
      await expect(page.locator('html')).toHaveAttribute('data-mahiro-theme', `candidate-${id}`)

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      )
      expect(overflow, `candidate ${id} horizontal overflow`).toBe(0)

      const select = page.locator('.mk-select-trigger').first()
      await select.click()
      await expect(page.getByRole('listbox')).toBeVisible()
      await page.keyboard.press('Escape')
      await expect(select).toBeFocused()

      const deleteTrigger = page.getByRole('button', { name: 'Delete workspace' }).first()
      await deleteTrigger.click()
      const dialog = page.getByRole('dialog', { name: 'Delete this workspace?' })
      await expect(dialog).toBeVisible()
      await page.keyboard.press('Escape')
      await expect(dialog).not.toBeVisible()
      await expect(deleteTrigger).toBeFocused()
      await deleteTrigger.hover()

      const results = await new AxeBuilder({ page }).analyze()
      expect(results.violations, `/visual/${id}`).toEqual([])
    }
  })
})
