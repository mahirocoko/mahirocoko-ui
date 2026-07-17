import AxeBuilder from '@axe-core/playwright'
import { expect, type Page, test } from '@playwright/test'

const PRIMARY_ROUTES = [
  '/en',
  '/en/docs',
  '/en/components',
  '/en/docs/components/button',
  '/en/docs/components/text-field',
  '/en/docs/components/select',
  '/en/docs/components/dialog',
  '/en/docs/components/tabs',
  '/en/docs/components/collapsible',
  '/theme-editor',
] as const

const RETIRED_ROUTES = ['/specimen', '/contract-lab', '/workspace/settings'] as const
const THAI_SMOKE_ROUTES = ['/', '/components', '/docs/components/button'] as const

const expectNoHorizontalOverflow = async (page: Page) => {
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    ),
  ).toBe(0)
}

const getHorizontalBounds = async (page: Page, selector: string) => {
  const box = await page.locator(selector).boundingBox()
  expect(box, `${selector} should have measurable geometry`).not.toBeNull()
  return { left: box?.x ?? 0, right: (box?.x ?? 0) + (box?.width ?? 0) }
}

const waitForAppHydration = async (page: Page) => {
  await expect(page.locator('html')).toHaveAttribute('data-app-hydrated', 'true')
}

test.describe('Docs App front door', () => {
  test('renders the current Theme to UI product truth before hydration', async ({ request }) => {
    const response = await request.get('/en')
    const html = await response.text()

    expect(response.ok()).toBe(true)
    expect(html).toContain('Own the reusable layer. Keep every product distinct.')
    expect(html).toContain('Executable system sheet')
    expect(html).toContain('Theme resolves mode')
    expect(html).toContain('UI behaves')
    expect(html).toContain('Docs expose the public contract')
    expect(html).not.toContain('Recipe stays local')
    expect(html).not.toContain('Workspace Settings')
  })

  test('keeps the live system sheet interactive and width-safe', async ({ page }) => {
    await page.goto('/en')

    await expect(
      page.getByRole('heading', {
        name: 'Own the reusable layer. Keep every product distinct.',
      }),
    ).toBeVisible()
    await expect(
      page.getByRole('heading', {
        name: 'One theme contract, visible through real UI behavior.',
      }),
    ).toBeVisible()
    await expect(page.locator('.system-sheet-panel')).toHaveCount(2)
    await expect(page.locator('.docs-directory-grid > section')).toHaveCount(3)

    const skipLink = page.getByRole('link', { name: 'Skip to content' })
    await skipLink.focus()
    await expect(skipLink).toBeFocused()
    await expect(skipLink).toBeVisible()

    const projectLabel = page.getByRole('textbox', { name: 'Project label' })
    await projectLabel.fill('Hiro Lab')

    const framework = page.locator('.system-sheet-components .mk-select-trigger')
    await framework.click()
    await page.getByRole('option', { name: /Vite/ }).click()
    await expect(framework).toContainText('Vite')

    await page.getByRole('button', { name: 'Save preview' }).click()
    await expect(page.getByText('Example revision 1 saved locally.')).toBeVisible()

    const dialogTrigger = page.getByRole('button', { name: 'Review behavior' })
    await dialogTrigger.click()
    const dialog = page.getByRole('dialog', { name: 'Review component behavior' })
    await expect(dialog).toContainText('Hiro Lab')
    await expect(dialog).toContainText('Vite')
    await dialog.getByRole('button', { name: 'Return to example' }).click()
    await expect(dialogTrigger).toBeFocused()

    await expect(page.getByRole('link', { name: /Browse components/ })).toHaveAttribute(
      'href',
      '/en/components',
    )
    await expectNoHorizontalOverflow(page)

    await page.setViewportSize({ width: 320, height: 800 })
    await page.goto('/en')
    await expectNoHorizontalOverflow(page)
    const mobileMenu = page.locator('.site-mobile-menu summary')
    expect(
      await mobileMenu.evaluate((element) => element.getBoundingClientRect().height),
    ).toBeGreaterThanOrEqual(44)
    await mobileMenu.click()
    for (const label of ['Docs', 'Components', 'Theme']) {
      const link = page.locator('.site-mobile-menu-panel').getByRole('link', { name: label })
      await expect(link).toBeVisible()
      expect(
        await link.evaluate((element) => element.getBoundingClientRect().height),
      ).toBeGreaterThanOrEqual(44)
    }
  })
})

test.describe('shared application shell and rail', () => {
  test('keeps one header and footer across current product routes', async ({ page }) => {
    for (const path of PRIMARY_ROUTES) {
      await page.goto(path)
      await expect(page.locator('.site-chrome-header')).toHaveCount(1)
      await expect(page.locator('.site-chrome-footer')).toHaveCount(1)
      const englishRoute = path === '/en' || path.startsWith('/en/')
      await expect(
        page.getByRole('link', {
          name: englishRoute ? 'mahirocoko UI home' : 'หน้าหลัก mahirocoko UI',
        }),
      ).toHaveAttribute('href', englishRoute ? '/en' : '/')
      await expect(page.locator('.site-footer-wordmark')).toHaveText('mahirocoko/ui')
      await expect(page.locator('html')).toHaveAttribute('data-mahiro-mode', 'dark')
      await expectNoHorizontalOverflow(page)
    }
  })

  test('aligns Home, Components, Docs, Header, and Footer to one canonical rail', async ({
    page,
  }) => {
    test.skip((page.viewportSize()?.width ?? 0) < 1000, 'Desktop rail geometry gate.')

    for (const [path, surfaceSelector] of [
      ['/en', '.docs-home-hero > .site-rail'],
      ['/en/components', '.components-page'],
      ['/en/docs', '.docs-shell'],
    ] as const) {
      await page.goto(path)
      const header = await getHorizontalBounds(page, '.site-chrome-header-inner')
      const surface = await getHorizontalBounds(page, surfaceSelector)
      const footer = await getHorizontalBounds(page, '.site-footer-directory')

      expect(Math.abs(surface.left - header.left), `${path} left rail`).toBeLessThanOrEqual(1)
      expect(Math.abs(surface.right - header.right), `${path} right rail`).toBeLessThanOrEqual(1)
      expect(Math.abs(footer.left - header.left), `${path} footer left rail`).toBeLessThanOrEqual(1)
      expect(
        Math.abs(footer.right - header.right),
        `${path} footer right rail`,
      ).toBeLessThanOrEqual(1)
    }
  })

  test('returns not found for intentionally retired product routes', async ({
    request,
    browserName,
    page,
  }) => {
    test.skip(
      browserName !== 'chromium' || (page.viewportSize()?.width ?? 0) < 1000,
      'One desktop server-route gate is sufficient.',
    )
    for (const path of RETIRED_ROUTES) {
      const response = await request.get(path)
      expect(response.status(), path).toBe(404)
    }
  })

  test('switches and persists the app color mode from the header', async ({ page }) => {
    await page.goto('/en/components')
    const root = page.locator('html')
    const toggle = page.getByRole('button', { name: 'Switch to light mode' })

    await expect(root).toHaveAttribute('data-mahiro-mode', 'dark')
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
    expect(await page.evaluate(() => localStorage.getItem('mahirocoko.ui.mode'))).toBe('light')

    await page.goto('/en/docs/components/button')
    await expect(root).toHaveAttribute('data-mahiro-mode', 'light')
    await page.reload({ waitUntil: 'domcontentloaded' })
    await expect(root).toHaveAttribute('data-mahiro-mode', 'light')

    await page.getByRole('button', { name: 'Switch to dark mode' }).click()
    await expect(root).toHaveAttribute('data-mahiro-mode', 'dark')
    expect(await page.evaluate(() => localStorage.getItem('mahirocoko.ui.mode'))).toBe('dark')
  })

  test('loads the English and Thai application font stack', async ({ page }) => {
    await page.goto('/components')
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
        document.fonts.check('16px "Noto Sans Thai Variable"', 'ระบบคอมโพเนนต์ที่อ่านง่าย'),
      ),
    ).toBe(true)
    await expect(page.getByRole('heading', { name: 'คอมโพเนนต์', level: 1 })).toBeVisible()
    const monoFamily = await page
      .locator('.components-kicker')
      .evaluate((element) => getComputedStyle(element).fontFamily)
    expect(monoFamily).toContain('ui-monospace')
    expect(monoFamily).not.toContain('JetBrains')
  })

  test('uses Thai by default and preserves an explicit English locale', async ({ page }) => {
    await page.goto('/components')
    await expect(page.locator('html')).toHaveAttribute('lang', 'th')
    await expect(page.getByRole('heading', { name: 'คอมโพเนนต์', level: 1 })).toBeVisible()
    await expect(
      page.locator('a[href="https://github.com/mahirocoko/mahirocoko-ui"]').first(),
    ).toBeAttached()

    await page.getByRole('button', { name: 'ค้นหาเอกสาร' }).click()
    const thaiSearch = page.getByRole('combobox', { name: 'ค้นหาในเอกสาร' })
    await thaiSearch.fill('สถานะ')
    await expect(page.getByRole('option').first()).toBeVisible()
    await page.getByRole('button', { name: 'ปิดหน้าต่างค้นหา' }).click()

    await page.getByRole('button', { name: 'Switch to English' }).click()
    await expect(page).toHaveURL(/\/en\/components$/)
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    await expect(page.getByRole('heading', { name: 'Components', level: 1 })).toBeVisible()
    await page.getByRole('button', { name: 'เปลี่ยนเป็นภาษาไทย' }).click()
    await expect(page).toHaveURL(/\/components$/)
  })
})

test.describe('Components catalog', () => {
  test('shows exactly six truthful linked component cards', async ({ page }) => {
    await page.goto('/en/components')
    await expect(page.getByRole('heading', { name: 'Components', level: 1 })).toBeVisible()
    await expect(page.locator('.component-catalog-card')).toHaveCount(6)
    await expect(page.getByText('6 of 6 components')).toBeVisible()
    await expect(page.locator('.component-category-badge')).toHaveCount(6)
    expect(
      await page
        .locator('.component-card-demo-frame')
        .first()
        .evaluate((element) => getComputedStyle(element).backgroundImage),
    ).toBe('none')

    for (const [name, href] of [
      ['Button', '/en/docs/components/button'],
      ['Text Field', '/en/docs/components/text-field'],
      ['Select', '/en/docs/components/select'],
      ['Dialog', '/en/docs/components/dialog'],
      ['Tabs', '/en/docs/components/tabs'],
      ['Collapsible', '/en/docs/components/collapsible'],
    ] as const) {
      await expect(page.getByRole('link', { name: `Read ${name} documentation` })).toHaveAttribute(
        'href',
        href,
      )
    }

    await expect(
      page.locator('.site-chrome-header a[href="/en/components"][aria-current="page"]').first(),
    ).toBeAttached()
    await expectNoHorizontalOverflow(page)
  })

  test('filters, clears, and opens component documentation', async ({ page }) => {
    await page.goto('/en/components')
    const search = page.getByRole('searchbox', { name: 'Search components' })

    await search.fill('dialog')
    await expect(page.locator('.component-catalog-card')).toHaveCount(1)
    await expect(page.getByText('1 of 6 components')).toBeVisible()
    await page.getByRole('link', { name: 'Read Dialog documentation' }).click()
    await expect(page).toHaveURL(/\/docs\/components\/dialog$/)
    await expect(page.getByRole('heading', { name: 'Dialog', level: 1 })).toBeVisible()

    await page.goto('/en/components')
    await search.fill('not-a-component')
    await expect(page.getByRole('heading', { name: /No component matches/ })).toBeVisible()
    await page.getByRole('button', { name: 'Clear search' }).click()
    await expect(page.locator('.component-catalog-card')).toHaveCount(6)
  })

  test('keeps the catalog width-safe and cards actionable at 390 and 320 pixels', async ({
    page,
  }) => {
    for (const width of [390, 320]) {
      await page.setViewportSize({ width, height: 844 })
      await page.goto('/en/components')
      await expectNoHorizontalOverflow(page)
      await expect(page.locator('.component-catalog-card')).toHaveCount(6)
      const firstLink = page.getByRole('link', { name: 'Read Button documentation' })
      expect(
        await firstLink.evaluate((element) => element.getBoundingClientRect().height),
      ).toBeGreaterThanOrEqual(44)
    }
  })
})

test.describe('component reference documentation', () => {
  test('provides functional search and active On-this-page navigation', async ({ page }) => {
    await page.goto('/en/docs/components/button')
    await waitForAppHydration(page)

    const searchTrigger = page.getByRole('button', { name: 'Search docs', exact: true })
    await expect(searchTrigger).toBeVisible()
    await searchTrigger.click()

    const searchDialog = page.getByRole('dialog', { name: 'Search documentation' })
    const searchInput = searchDialog.getByRole('combobox', { name: 'Search documentation' })
    await expect(searchInput).toBeFocused()
    await searchInput.fill('pending')
    await expect(
      searchDialog.getByRole('option', { name: 'pendingLabel', exact: true }),
    ).toBeVisible()
    expect(
      (await new AxeBuilder({ page }).exclude('[data-base-ui-focus-guard]').analyze()).violations,
    ).toEqual([])

    await searchInput.press('ArrowDown')
    const activeSearchOption = searchDialog.getByRole('option', {
      name: 'pendingLabel',
      exact: true,
    })
    await expect(activeSearchOption).toHaveAttribute('data-active', '')
    await expect(activeSearchOption).toHaveAttribute('tabindex', '-1')
    const activeSearchOptionId = await activeSearchOption.getAttribute('id')
    expect(activeSearchOptionId).not.toBeNull()
    await expect(searchInput).toHaveAttribute('aria-activedescendant', activeSearchOptionId ?? '')
    await searchInput.press('Tab')
    await expect(activeSearchOption).not.toBeFocused()
    await searchInput.focus()
    await searchInput.press('Enter')
    await expect(page).toHaveURL(/#public-api$/)
    await expect(searchDialog).toBeHidden()

    await expect(page.locator('.docs-nav-header, .docs-package-scope, .page-tree')).toHaveCount(0)
    await expect(page.locator('.docs-sidebar-group')).toHaveCount(7)
    if ((page.viewportSize()?.width ?? 0) > 680) {
      await expect(page.locator('.docs-toc a[href="#reference"]')).toHaveAttribute(
        'data-active',
        'true',
      )
      await expect(page.locator('.docs-toc a[href="#public-api"]')).toBeVisible()
      expect(await page.locator('.toc-track-base').getAttribute('d')).toContain(' C ')
    }

    await page.keyboard.press('Control+k')
    await expect(searchDialog).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(searchTrigger).toBeFocused()

    if ((page.viewportSize()?.width ?? 0) <= 680) {
      const compactContents = page.locator('.docs-toc-mobile')
      await expect(compactContents).toBeVisible()
      await compactContents.locator('.mk-collapsible-trigger').click()
      await expect(compactContents.locator('a[href="#public-api"]')).toBeVisible()

      const mobileNavigation = page.locator('.docs-nav-mobile')
      await mobileNavigation.getByText('Browse documentation', { exact: true }).click()
      await expect(
        mobileNavigation.locator('a[href="/en/docs/components/button"][aria-current="page"]'),
      ).toBeVisible()
    }
  })

  test('switches each example between live Preview and Code', async ({ page }) => {
    await page.goto('/en/docs/components/button')
    await waitForAppHydration(page)
    const example = page.locator('.component-example').first()
    const previewTab = example.getByRole('tab', { name: 'Preview' })
    const codeTab = example.getByRole('tab', { name: 'Code' })

    await expect(previewTab).toHaveAttribute('aria-selected', 'true')
    await expect(previewTab).toHaveAttribute('tabindex', '0')
    await expect(codeTab).toHaveAttribute('tabindex', '-1')
    await previewTab.focus()
    await previewTab.press('ArrowRight')
    await expect(codeTab).toBeFocused()
    await expect(codeTab).toHaveAttribute('aria-selected', 'true')
    await expect(codeTab).toHaveAttribute('tabindex', '0')
    await expect(example.getByRole('tabpanel')).toContainText('<Button')
    await codeTab.press('Home')
    await expect(previewTab).toBeFocused()
    await expect(previewTab).toHaveAttribute('aria-selected', 'true')
    await previewTab.press('End')
    await expect(codeTab).toBeFocused()
    await previewTab.click()
    await expect(example.getByRole('button', { name: 'Continue' })).toBeVisible()

    await expect(
      page.locator('.site-chrome-header a[href="/en/components"][aria-current="page"]').first(),
    ).toBeAttached()
    await expect(
      page
        .locator('.docs-sidebar-group a[href="/en/docs/components/button"][aria-current="page"]')
        .first(),
    ).toBeAttached()
  })

  test('retains Button and Text Field state behavior in live examples', async ({ page }) => {
    await page.goto('/en/docs/components/button')
    await waitForAppHydration(page)
    const pending = page.getByRole('button', { name: 'Saving changes' })
    await expect(pending).toHaveAttribute('aria-busy', 'true')
    await expect(pending).toHaveAttribute('aria-disabled', 'true')
    await pending.focus()
    await expect(pending).toBeFocused()
    await expect(page.getByRole('button', { name: 'Unavailable' })).toBeDisabled()

    await page.goto('/en/docs/components/text-field')
    await waitForAppHydration(page)
    const invalid = page.getByRole('textbox', { name: 'Workspace handle' })
    await expect(invalid).toHaveAttribute('aria-invalid', 'true')
    await expect(invalid).toHaveAccessibleDescription(/at least three characters/i)
    const geometry = await page
      .getByRole('textbox', { name: 'Display name' })
      .evaluate((element) => ({
        height: element.getBoundingClientRect().height,
        fontSize: Number.parseFloat(getComputedStyle(element).fontSize),
      }))
    if ((page.viewportSize()?.width ?? 0) <= 680) {
      expect(geometry.height).toBeGreaterThanOrEqual(42)
      expect(geometry.fontSize).toBeGreaterThanOrEqual(16)
    } else {
      expect(geometry.height).toBeGreaterThanOrEqual(36)
      expect(geometry.fontSize).toBeGreaterThanOrEqual(14)
    }
  })

  test('supports Select keyboard choice, disabled options, and read-only stability', async ({
    page,
  }) => {
    await page.goto('/en/docs/components/select')
    await waitForAppHydration(page)
    const framework = page.getByRole('combobox', { name: 'Framework', exact: true })
    await framework.click()
    await expect(page.getByRole('listbox')).toBeVisible()
    await expect(page.getByRole('option', { name: /TanStack Start/ })).toHaveAttribute(
      'aria-disabled',
      'true',
    )
    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('Enter')
    await expect(framework).toBeFocused()
    await expect(framework).toContainText('Vite')

    const readOnly = page.getByRole('combobox', { name: 'Read-only framework' })
    await readOnly.focus()
    await readOnly.click()
    await expect(page.getByRole('listbox')).toHaveCount(0)
    await expect(readOnly).toContainText('Vite')
  })

  test('contains and restores Dialog focus while honoring dismissal policy', async ({ page }) => {
    await page.goto('/en/docs/components/dialog')
    await waitForAppHydration(page)
    const basicTrigger = page.getByRole('button', { name: 'Open dialog' })
    await basicTrigger.click()
    const dialog = page.getByRole('dialog', { name: 'Review component contract' })
    await expect(dialog).toBeVisible()
    await expect
      .poll(() => dialog.evaluate((element) => element.contains(document.activeElement)))
      .toBe(true)
    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
    await expect(basicTrigger).toBeFocused()

    await page.getByRole('button', { name: 'Open locked dialog' }).click()
    const lockedDialog = page.getByRole('dialog', { name: 'Finish this decision' })
    await page.keyboard.press('Escape')
    await expect(lockedDialog).toBeVisible()
    await lockedDialog.getByRole('button', { name: 'Close explicitly' }).click()
    await expect(lockedDialog).toBeHidden()
    await expect(page.getByRole('button', { name: 'Open locked dialog' })).toBeFocused()
  })

  test('uses package-owned Tabs and Collapsible behavior in their reference pages', async ({
    page,
  }) => {
    await page.goto('/en/docs/components/tabs')
    await waitForAppHydration(page)
    const settingsTabs = page.getByRole('tablist', { name: 'Settings section' })
    const profile = settingsTabs.getByRole('tab', { name: 'Profile' })
    const notifications = settingsTabs.getByRole('tab', { name: 'Notifications' })
    await profile.focus()
    await profile.press('ArrowRight')
    await expect(notifications).toBeFocused()
    await expect(notifications).toHaveAttribute('aria-selected', 'true')
    await expect(settingsTabs.getByRole('tab', { name: 'Billing' })).toHaveAttribute(
      'aria-disabled',
      'true',
    )

    await page.goto('/en/docs/components/collapsible')
    await waitForAppHydration(page)
    const disclosure = page.getByRole('button', { name: 'Advanced options' })
    await expect(disclosure).toHaveAttribute('aria-expanded', 'true')
    await disclosure.click()
    await expect(disclosure).toHaveAttribute('aria-expanded', 'false')
    await disclosure.press('Enter')
    await expect(disclosure).toHaveAttribute('aria-expanded', 'true')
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
    await page.getByRole('button', { name: 'Undo' }).click()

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

    const densityTrigger = page.locator('.mk-select-trigger').filter({ hasText: 'Comfortable' })
    await densityTrigger.click()
    await page.getByRole('option', { name: 'Compact' }).click()
    await expect(previewRoot).toHaveAttribute('data-mahiro-density', 'compact')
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

    await primaryGroup.getByLabel('light Primary', { exact: true }).fill('#334455')
    await expect
      .poll(() =>
        previewRoot.evaluate((element) =>
          getComputedStyle(element).getPropertyValue('--mh-semantic-color-primary'),
        ),
      )
      .toBe('#334455')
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
    for (const path of [...PRIMARY_ROUTES, ...THAI_SMOKE_ROUTES]) {
      await page.goto(path)
      const results = await new AxeBuilder({ page }).analyze()
      expect(results.violations, path).toEqual([])
    }
  })

  test('keeps transitions effectively disabled with reduced motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/en/docs/components/dialog')
    await page.getByRole('button', { name: 'Open dialog' }).click()
    const duration = await page
      .getByRole('dialog', { name: 'Review component contract' })
      .evaluate((element) => getComputedStyle(element).transitionDuration)
    expect(['0s', '0.001s']).toContain(duration)
  })

  test('retains visible component boundaries in forced colors', async ({ page, browserName }) => {
    test.skip(browserName !== 'chromium', 'Forced-colors emulation is a Chromium gate.')
    await page.emulateMedia({ forcedColors: 'active' })
    await page.goto('/en/docs/components/text-field')
    const input = page.getByRole('textbox', { name: 'Display name' })
    await input.focus()
    await expect(input).toBeFocused()
    await expect(page.locator('.mk-input-frame').first()).toBeVisible()

    await page.goto('/en/docs/components/button')
    await expect(page.getByRole('button', { name: 'Continue' })).toBeVisible()
  })
})

test.describe('visual archive isolation', () => {
  test('keeps rejected candidates functional, accessible, and width-safe', async ({ page }) => {
    for (const id of ['a', 'b', 'c']) {
      await page.goto(`/visual/${id}`)
      await expect(page.locator('html')).toHaveAttribute('data-mahiro-theme', 'mahirocoko-docs-app')
      await expect(page.locator('.visual-candidate')).toHaveAttribute(
        'data-mahiro-theme',
        `candidate-${id}`,
      )
      await expectNoHorizontalOverflow(page)

      const select = page.locator('.mk-select-trigger').first()
      await select.click()
      await expect(page.getByRole('listbox')).toBeVisible()
      await page.keyboard.press('Escape')
      await expect(select).toBeFocused()

      const deleteTrigger = page.getByRole('button', { name: 'Delete workspace' }).first()
      await deleteTrigger.click()
      const dialog = page.getByRole('dialog', { name: 'Delete this workspace?' })
      await expect(dialog).toBeVisible()
      expect(
        await dialog.evaluate((element) => element.closest('.visual-candidate') !== null),
      ).toBe(true)
      await page.keyboard.press('Escape')
      await expect(dialog).not.toBeVisible()

      const results = await new AxeBuilder({ page }).analyze()
      expect(results.violations, `/visual/${id}`).toEqual([])
    }
  })
})
