import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

test.describe('Docs App front door', () => {
  test('renders truthful product and proof content before hydration', async ({ request }) => {
    const response = await request.get('/')
    const html = await response.text()

    expect(response.ok()).toBe(true)
    expect(html).toContain('Own the reusable layer. Keep every product distinct.')
    expect(html).toContain('Executable system sheet')
    expect(html).toContain('Theme resolves')
    expect(html).toContain('UI behaves')
    expect(html).toContain('Recipe stays local')
    expect(html).toContain('Package publication and broad recipe coverage are not established.')
  })

  test('preserves the complete composition and narrow geometry', async ({ page, browserName }) => {
    await page.goto('/')

    await expect(
      page.getByRole('heading', {
        name: 'Own the reusable layer. Keep every product distinct.',
      }),
    ).toBeVisible()
    await expect(
      page.getByRole('heading', {
        name: 'One system contract, visible across three ownership layers.',
      }),
    ).toBeVisible()
    await expect(page.locator('.system-sheet-panel')).toHaveCount(3)
    await expect(page.locator('.docs-directory-grid > section')).toHaveCount(4)

    const homeLink = page.getByRole('link', { name: 'mahirocoko UI home' })
    await page.keyboard.press(browserName === 'webkit' ? 'Alt+Tab' : 'Tab')
    await expect(homeLink).toBeFocused()
    await expect
      .poll(() => homeLink.evaluate((element) => getComputedStyle(element).outlineStyle))
      .not.toBe('none')

    const workspaceName = page.getByRole('textbox', { name: 'Workspace name' })
    await workspaceName.fill('Hiro Lab')
    await expect(page.locator('.system-sheet-recipe-title strong')).toHaveText('Hiro Lab')

    const framework = page.locator('.system-sheet-components .mk-select-trigger')
    await framework.click()
    await page.getByRole('option', { name: /Vite/ }).click()
    await expect(page.locator('.system-sheet-recipe-body dd').first()).toHaveText('Vite')

    await page.getByRole('button', { name: 'Save preview' }).click()
    await expect(page.getByText('Preview revision 1 saved locally.')).toBeVisible()

    const dialogTrigger = page.getByRole('button', { name: 'Review recipe' })
    await dialogTrigger.click()
    const dialog = page.getByRole('dialog', { name: 'Review this app-owned recipe' })
    await expect(dialog).toContainText('Hiro Lab')
    await dialog.getByRole('button', { name: 'Return to the sheet' }).click()
    await expect(dialogTrigger).toBeFocused()

    await expect(page.getByRole('link', { name: /Read the docs/ }).first()).toHaveAttribute(
      'href',
      '/docs',
    )
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      ),
    ).toBe(0)

    await page.setViewportSize({ width: 320, height: 800 })
    await page.goto('/')
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      ),
    ).toBe(0)
    const mobileMenu = page.locator('.site-mobile-menu summary')
    expect(
      await mobileMenu.evaluate((element) => element.getBoundingClientRect().height),
    ).toBeGreaterThanOrEqual(44)
    await mobileMenu.click()
    expect(
      await page
        .locator('.site-mobile-menu-panel')
        .getByRole('link', { name: 'Docs', exact: true })
        .evaluate((element) => element.getBoundingClientRect().height),
    ).toBeGreaterThanOrEqual(44)
    await expect(page.getByText('Executable system sheet')).toBeVisible()
    await expect(page.getByText('Foundation status')).toBeVisible()
  })
})

test.describe('shared application shell', () => {
  test('keeps one header and footer across primary routes', async ({ page }) => {
    for (const path of [
      '/',
      '/docs',
      '/specimen',
      '/theme-editor',
      '/workspace/settings',
      '/contract-lab',
    ]) {
      await page.goto(path)
      await expect(page.locator('.site-chrome-header')).toHaveCount(1)
      await expect(page.locator('.site-chrome-footer')).toHaveCount(1)
      await expect(page.getByRole('link', { name: 'mahirocoko UI home' })).toHaveAttribute(
        'href',
        '/',
      )
      await expect(page.locator('.site-footer-wordmark')).toHaveText('mahirocoko/ui')
      await expect(page.locator('html')).toHaveAttribute('data-mahiro-mode', 'dark')
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        ),
      ).toBe(0)
    }

    if ((page.viewportSize()?.width ?? 0) <= 680) {
      await page.goto('/')
      await page.locator('.site-mobile-menu summary').click()
      for (const label of ['Theme', 'Workspace', 'Evidence']) {
        const link = page.locator('.site-mobile-menu-panel').getByRole('link', { name: label })
        await expect(link).toBeVisible()
        expect(
          await link.evaluate((element) => element.getBoundingClientRect().height),
        ).toBeGreaterThanOrEqual(44)
      }
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
    }
  })

  test('switches and persists the app color mode from the header', async ({ page }) => {
    await page.goto('/')
    const root = page.locator('html')
    const toggle = page.getByRole('button', { name: 'Switch to light mode' })

    await expect(root).toHaveAttribute('data-mahiro-mode', 'dark')
    await expect(toggle).toBeVisible()
    expect(
      await toggle.evaluate((element) => element.getBoundingClientRect().height),
    ).toBeGreaterThanOrEqual((page.viewportSize()?.width ?? 0) <= 680 ? 44 : 36)

    await toggle.focus()
    await page.keyboard.press('Enter')
    await expect(root).toHaveAttribute('data-mahiro-mode', 'light')
    await expect(page.getByRole('button', { name: 'Switch to dark mode' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(247, 247, 248)')
    await expect(page.locator('.site-theme-icon-sun')).toBeVisible()
    await expect(page.locator('.site-theme-icon-moon')).toBeHidden()
    expect(await page.evaluate(() => localStorage.getItem('mahirocoko.ui.mode'))).toBe('light')

    await page.goto('/docs')
    await expect(root).toHaveAttribute('data-mahiro-mode', 'light')
    await page.reload({ waitUntil: 'domcontentloaded' })
    await expect(root).toHaveAttribute('data-mahiro-mode', 'light')
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])

    await page.getByRole('button', { name: 'Switch to dark mode' }).click()
    await expect(root).toHaveAttribute('data-mahiro-mode', 'dark')
    await expect(page.getByRole('button', { name: 'Switch to light mode' })).toHaveAttribute(
      'aria-pressed',
      'false',
    )
    expect(await page.evaluate(() => localStorage.getItem('mahirocoko.ui.mode'))).toBe('dark')
  })

  test('loads the English and Thai application font stack', async ({ page }) => {
    await page.goto('/specimen')
    await page.evaluate(async () => {
      await document.fonts.ready
    })

    const fontFamily = await page
      .locator('body')
      .evaluate((element) => getComputedStyle(element).fontFamily)
    expect(fontFamily).toContain('Manrope Variable')
    expect(fontFamily).toContain('Noto Sans Thai Variable')
    expect(
      await page.evaluate(() => document.fonts.check('16px "Manrope Variable"', 'mahirocoko')),
    ).toBe(true)
    expect(
      await page.evaluate(() =>
        document.fonts.check('16px "Noto Sans Thai Variable"', 'ระบบที่ดีควรอ่านง่าย'),
      ),
    ).toBe(true)
    await expect(page.getByText('ระบบที่ดีควรอ่านง่ายทั้งภาษาไทยและภาษาอังกฤษ')).toBeVisible()
  })

  test('keeps shared chrome around archived visual surfaces', async ({ page }) => {
    for (const path of ['/visual/a', '/visual/b', '/visual/c']) {
      await page.goto(path)
      await expect(page.locator('.site-chrome-header')).toHaveCount(1)
      await expect(page.locator('.site-chrome-footer')).toHaveCount(1)
      await expect(page.locator('.site-chrome-header')).toHaveCSS(
        'border-bottom-color',
        'rgb(38, 39, 45)',
      )
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        ),
      ).toBe(0)
    }
  })
})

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
  test('keeps fallback generation explicit and applies density inside the preview', async ({
    page,
  }) => {
    await page.goto('/theme-editor')
    const previewRoot = page.locator('.editor-theme-preview-root')
    await page.getByText('Seed families & hex', { exact: true }).click()
    const familyButtonHeight = await page
      .getByRole('button', { name: 'Blue' })
      .evaluate((element) => element.getBoundingClientRect().height)
    expect(familyButtonHeight).toBeGreaterThanOrEqual(
      (page.viewportSize()?.width ?? 0) <= 680 ? 44 : 36,
    )
    const original = await previewRoot.evaluate((element) =>
      getComputedStyle(element).getPropertyValue('--mh-semantic-color-primary'),
    )

    await page.getByRole('button', { name: 'Violet' }).click()
    await expect(page.getByRole('button', { name: 'Violet' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    await expect
      .poll(() =>
        previewRoot.evaluate((element) =>
          getComputedStyle(element).getPropertyValue('--mh-semantic-color-primary'),
        ),
      )
      .toBe(original)
    await page.getByRole('button', { name: /Replace \d+ dark values from seeds/ }).click()
    await expect
      .poll(() =>
        previewRoot.evaluate((element) =>
          getComputedStyle(element).getPropertyValue('--mh-semantic-color-primary'),
        ),
      )
      .not.toBe(original)
    await expect(
      page.getByRole('button', { name: 'Replace 0 dark values from seeds' }),
    ).toBeDisabled()
    await expect(page.getByText(/Replaced \d+ dark values from seeds/)).toBeVisible()
    await page.getByRole('button', { name: 'Undo' }).click()
    await expect
      .poll(() =>
        previewRoot.evaluate((element) =>
          getComputedStyle(element).getPropertyValue('--mh-semantic-color-primary'),
        ),
      )
      .toBe(original)
    await page.getByRole('button', { name: /Replace \d+ dark values from seeds/ }).click()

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
      await page.getByRole('button', { name: /Replace \d+ dark values from seeds/ }).click()
      await expect(page.getByText('0 contrast findings')).toBeVisible()
    }
    for (const family of ['Gray', 'Zinc', 'Slate', 'Neutral', 'Stone']) {
      await page.getByRole('button', { name: family }).click()
      await page.getByRole('button', { name: /Replace \d+ dark values from seeds/ }).click()
      await expect(page.getByText('0 contrast findings')).toBeVisible()
    }

    await page.getByText('Fallback seed hex', { exact: true }).click()
    await page.locator('.editor-advanced-colors').getByLabel('Primary').fill('#7a3ee6')
    await expect(page.getByText(/Custom · #7A3EE6/i)).toBeVisible()

    const densityTrigger = page.locator('.mk-select-trigger').filter({ hasText: 'Comfortable' })
    await densityTrigger.click()
    await page.getByRole('option', { name: 'Compact' }).click()
    await expect(previewRoot).toHaveAttribute('data-mahiro-density', 'compact')

    await page.getByRole('textbox', { name: 'Button inline padding' }).fill('20px')
    const expectedPadding = (page.viewportSize()?.width ?? 0) <= 680 ? '22px' : '20px'
    await expect(page.getByRole('button', { name: 'Save changes' })).toHaveCSS(
      'padding-left',
      expectedPadding,
    )
  })

  test('authors light and dark colors independently without contrast mutation', async ({
    page,
  }) => {
    await page.goto('/theme-editor')
    const appRoot = page.locator('html')
    const previewRoot = page.locator('.editor-theme-preview-root')
    const primaryGroup = page.locator('.editor-mode-color-group[data-group="primary"]')

    await primaryGroup.locator('summary').click()
    await primaryGroup.getByLabel('dark Primary', { exact: true }).fill('#ffffff')
    await expect
      .poll(() =>
        previewRoot.evaluate((element) =>
          getComputedStyle(element).getPropertyValue('--mh-semantic-color-primary'),
        ),
      )
      .toBe('#FFFFFF')
    await expect
      .poll(() =>
        appRoot.evaluate((element) =>
          getComputedStyle(element).getPropertyValue('--mh-semantic-color-primary'),
        ),
      )
      .toBe('#246BFD')
    await expect(page.getByText(/[1-9]\d* contrast findings/)).toBeVisible()
    expect(
      (await new AxeBuilder({ page }).exclude('.editor-theme-preview-root').analyze()).violations,
    ).toEqual([])

    const modeTrigger = page.locator('.mk-select-trigger').filter({ hasText: 'Dark' })
    await modeTrigger.click()
    await page.getByRole('option', { name: 'Light' }).click()
    await expect(previewRoot).toHaveAttribute('data-mahiro-mode', 'light')
    await expect(appRoot).toHaveAttribute('data-mahiro-mode', 'dark')
    await expect
      .poll(() =>
        previewRoot.evaluate((element) =>
          getComputedStyle(element).getPropertyValue('--mh-semantic-color-primary'),
        ),
      )
      .toBe('#246BFD')

    await primaryGroup.getByLabel('light Primary', { exact: true }).fill('#334455')
    await expect
      .poll(() =>
        previewRoot.evaluate((element) =>
          getComputedStyle(element).getPropertyValue('--mh-semantic-color-primary'),
        ),
      )
      .toBe('#334455')

    await page.locator('.mk-select-trigger').filter({ hasText: 'Light' }).click()
    await page.getByRole('option', { name: 'Dark' }).click()
    await expect
      .poll(() =>
        previewRoot.evaluate((element) =>
          getComputedStyle(element).getPropertyValue('--mh-semantic-color-primary'),
        ),
      )
      .toBe('#FFFFFF')

    await expect(page.getByRole('textbox', { name: 'Canonical JSON theme' })).toHaveValue(
      /"light": \{[\s\S]*"colorPrimary": "#334455"[\s\S]*"dark": \{[\s\S]*"colorPrimary": "#FFFFFF"/,
    )
  })

  test('renders canonical export and contrast diagnostics', async ({ page }) => {
    await page.goto('/theme-editor')
    await expect(page.getByText('Canonical export')).toBeVisible()
    await expect(page.getByRole('textbox', { name: 'Canonical JSON theme' })).toHaveValue(
      /"schemaVersion": 1/,
    )
    await expect(page.getByRole('textbox', { name: 'Canonical JSON theme' })).toHaveValue(
      /"semantic": \{[\s\S]*"light": \{[\s\S]*"dark": \{/,
    )
    await expect(page.locator('.diagnostic-list > div')).not.toHaveCount(0)
  })
})

test.describe('accessibility and environment', () => {
  test('has no automated accessibility violations on primary surfaces', async ({ page }) => {
    for (const path of [
      '/',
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
    await page.goto('/')
    const landingDurationMs = await page
      .getByRole('link', { name: /Read the docs/ })
      .first()
      .evaluate((element) => Number.parseFloat(getComputedStyle(element).transitionDuration) * 1000)
    expect(landingDurationMs).toBeLessThanOrEqual(1)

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

    const specimenRoot = page.locator('.specimen-page')
    await expect(page.locator('html')).toHaveAttribute('data-mahiro-mode', 'dark')
    await expect(specimenRoot).toHaveAttribute('data-mahiro-mode', 'dark')
    await page.getByRole('button', { name: 'Light preview' }).click()
    await expect(specimenRoot).toHaveAttribute('data-mahiro-mode', 'light')
    await expect(page.locator('html')).toHaveAttribute('data-mahiro-mode', 'dark')
    await page.getByRole('button', { name: 'Dark preview' }).click()
    await expect(specimenRoot).toHaveAttribute('data-mahiro-mode', 'dark')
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
      await expect(page.locator('html')).toHaveAttribute('data-mahiro-theme', 'mahirocoko-docs-app')
      await expect(page.locator('.visual-candidate')).toHaveAttribute(
        'data-mahiro-theme',
        `candidate-${id}`,
      )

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
      await expect(dialog).toHaveCSS(
        '--mh-semantic-color-background',
        await page
          .locator('.visual-candidate')
          .evaluate((element) =>
            getComputedStyle(element).getPropertyValue('--mh-semantic-color-background').trim(),
          ),
      )
      expect(
        await dialog.evaluate((element) => element.closest('.visual-candidate') !== null),
      ).toBe(true)
      await page.keyboard.press('Escape')
      await expect(dialog).not.toBeVisible()
      await expect(deleteTrigger).toBeFocused()
      await deleteTrigger.hover()

      const results = await new AxeBuilder({ page }).analyze()
      expect(results.violations, `/visual/${id}`).toEqual([])
    }
  })
})
