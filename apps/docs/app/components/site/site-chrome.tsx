import { applyThemeToElement, type ThemeMode, type ThemeRuntimeHandle } from '@mahirocoko/theme'
import { UI_COMPONENT_THEMES } from '@mahirocoko/ui'
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { DocsSearch } from '@/components/docs/docs-search'
import { APP_THEME, APP_THEME_STORAGE_KEY } from '@/lib/app-theme'
import { stripLocalePrefix, useAppI18n } from '@/lib/i18n'

const HEADER_NAVIGATION = [
  { href: '/docs', label: { th: 'เอกสาร', en: 'Docs' } },
  { href: '/components', label: { th: 'คอมโพเนนต์', en: 'Components' } },
  { href: '/theme-editor', label: { th: 'ธีม', en: 'Theme' } },
] as const

const FOOTER_GROUPS = [
  {
    label: { th: 'ระบบ', en: 'System' },
    links: [
      { label: { th: 'เอกสาร', en: 'Documentation' }, href: '/docs' },
      { label: { th: 'คอมโพเนนต์', en: 'Components' }, href: '/components' },
      { label: { th: 'โมเดลธีม', en: 'Theme model' }, href: '/docs/theme' },
    ],
  },
  {
    label: { th: 'เครื่องมือ', en: 'Workbench' },
    links: [
      { label: { th: 'เครื่องมือปรับธีม', en: 'Theme editor' }, href: '/theme-editor' },
      { label: { th: 'ผลการเลือก Foundation', en: 'Foundation result' }, href: '/docs/results' },
      { label: { th: 'งานภาพที่เก็บไว้', en: 'Visual archive' }, href: '/docs/visual-candidates' },
    ],
  },
  {
    label: { th: 'คอมโพเนนต์ปัจจุบัน', en: 'Current components' },
    links: [
      { label: { th: 'Button', en: 'Button' }, href: '/docs/components/button' },
      { label: { th: 'Text Field', en: 'Text Field' }, href: '/docs/components/text-field' },
      { label: { th: 'Select', en: 'Select' }, href: '/docs/components/select' },
      { label: { th: 'Dialog', en: 'Dialog' }, href: '/docs/components/dialog' },
      { label: { th: 'Tabs', en: 'Tabs' }, href: '/docs/components/tabs' },
      { label: { th: 'Collapsible', en: 'Collapsible' }, href: '/docs/components/collapsible' },
    ],
  },
] as const

const isPrimaryNavigationCurrent = (href: string, pathname: string) => {
  const currentPath = stripLocalePrefix(pathname)
  if (href === '/components') {
    return currentPath === '/components' || currentPath.startsWith('/docs/components')
  }

  if (href === '/docs') {
    return currentPath.startsWith('/docs') && !currentPath.startsWith('/docs/components')
  }

  return currentPath === href
}

const BrandMark = () => (
  <span className="site-brand-mark" aria-hidden="true">
    <i />
    <i />
    <i />
    <i />
  </span>
)

const SunIcon = () => (
  <svg className="site-theme-icon-sun" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <circle cx="10" cy="10" r="3.25" stroke="currentColor" strokeWidth="1.5" />
    <path
      d="M10 2.25v1.5M10 16.25v1.5M2.25 10h1.5M16.25 10h1.5M4.52 4.52l1.06 1.06M14.42 14.42l1.06 1.06M15.48 4.52l-1.06 1.06M5.58 14.42l-1.06 1.06"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="1.5"
    />
  </svg>
)

const MoonIcon = () => (
  <svg className="site-theme-icon-moon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path
      d="M16.35 12.16A6.7 6.7 0 0 1 7.84 3.65a6.7 6.7 0 1 0 8.51 8.51Z"
      stroke="currentColor"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
  </svg>
)

const GitHubIcon = () => (
  <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path
      d="M10 2.5a7.5 7.5 0 0 0-2.37 14.62c.38.07.51-.16.51-.36v-1.45c-2.1.46-2.54-.89-2.54-.89-.34-.87-.84-1.1-.84-1.1-.69-.47.05-.46.05-.46.76.05 1.16.78 1.16.78.68 1.16 1.77.83 2.2.63.07-.49.27-.83.48-1.02-1.68-.19-3.44-.84-3.44-3.71 0-.82.29-1.49.78-2.02-.08-.19-.34-.96.07-1.99 0 0 .64-.2 2.06.77A7.2 7.2 0 0 1 10 5.55c.64 0 1.27.08 1.87.25 1.43-.97 2.06-.77 2.06-.77.42 1.03.16 1.8.08 1.99.49.53.78 1.2.78 2.02 0 2.88-1.77 3.51-3.45 3.7.27.24.51.7.51 1.41v2.61c0 .2.14.43.52.36A7.5 7.5 0 0 0 10 2.5Z"
      fill="currentColor"
    />
  </svg>
)

const currentAppMode = (): ThemeMode =>
  document.documentElement.dataset.mahiroMode === 'light' ? 'light' : 'dark'

const SiteThemeSwitch = () => {
  const { isThai } = useAppI18n()
  const runtimeRef = useRef<ThemeRuntimeHandle | null>(null)
  const [mode, setMode] = useState<ThemeMode>('dark')
  const [announcement, setAnnouncement] = useState('')

  useEffect(() => {
    const activeMode = currentAppMode()
    setMode(activeMode)
    runtimeRef.current = applyThemeToElement(document.documentElement, APP_THEME, {
      mode: activeMode,
      density: 'comfortable',
      components: UI_COMPONENT_THEMES,
    })
    return () => {
      runtimeRef.current?.dispose()
      runtimeRef.current = null
    }
  }, [])

  const toggleMode = () => {
    const nextMode: ThemeMode = currentAppMode() === 'dark' ? 'light' : 'dark'
    runtimeRef.current?.update(APP_THEME, {
      mode: nextMode,
      density: 'comfortable',
      components: UI_COMPONENT_THEMES,
    })
    try {
      localStorage.setItem(APP_THEME_STORAGE_KEY, nextMode)
    } catch {
      // Persistence is optional; the active document mode still updates.
    }
    setMode(nextMode)
    setAnnouncement(
      isThai
        ? `เปลี่ยนเป็นโหมด${nextMode === 'light' ? 'สว่าง' : 'มืด'}แล้ว`
        : `${nextMode === 'light' ? 'Light' : 'Dark'} mode enabled`,
    )
  }

  const nextModeLabel = isThai
    ? `เปลี่ยนเป็นโหมด${mode === 'dark' ? 'สว่าง' : 'มืด'}`
    : `Switch to ${mode === 'dark' ? 'light' : 'dark'} mode`

  return (
    <>
      <button
        className="site-header-icon-action site-theme-switch"
        type="button"
        aria-label={nextModeLabel}
        aria-pressed={mode === 'light'}
        title={nextModeLabel}
        onClick={toggleMode}
      >
        <SunIcon />
        <MoonIcon />
      </button>
      <span className="site-visually-hidden" aria-live="polite">
        {announcement}
      </span>
    </>
  )
}

const SiteLocaleSwitch = () => {
  const { locale, setLocale } = useAppI18n()
  const nextLocale = locale === 'th' ? 'en' : 'th'
  const label = locale === 'th' ? 'Switch to English' : 'เปลี่ยนเป็นภาษาไทย'

  return (
    <button
      className="site-locale-switch"
      type="button"
      aria-label={label}
      title={label}
      onClick={() => setLocale(nextLocale)}
    >
      {nextLocale.toUpperCase()}
    </button>
  )
}

const SiteHeader = () => {
  const { locale, localePath, isThai } = useAppI18n()
  const { pathname } = useLocation()
  const mobileMenuRef = useRef<HTMLDetailsElement>(null)

  useEffect(() => {
    mobileMenuRef.current?.removeAttribute('open')
  }, [pathname])

  return (
    <header className="site-chrome-header">
      <div className="site-rail site-chrome-header-inner">
        <Link
          className="site-chrome-brand"
          to={localePath('/')}
          aria-label={isThai ? 'หน้าหลัก mahirocoko UI' : 'mahirocoko UI home'}
        >
          <BrandMark />
          <strong>mahirocoko/ui</strong>
        </Link>

        <nav className="site-desktop-nav" aria-label={isThai ? 'เมนูหลัก' : 'Primary navigation'}>
          {HEADER_NAVIGATION.map((item) => {
            const isCurrent = isPrimaryNavigationCurrent(item.href, pathname)

            return (
              <Link
                aria-current={isCurrent ? 'page' : undefined}
                key={item.href}
                to={localePath(item.href)}
              >
                {item.label[locale]}
              </Link>
            )
          })}
        </nav>

        <div className="site-header-actions">
          <DocsSearch />
          <a
            className="site-header-icon-action site-github-action"
            href="https://github.com/mahirocoko/mahirocoko-ui"
            target="_blank"
            rel="noreferrer"
            aria-label={isThai ? 'เปิด GitHub repository' : 'Open GitHub repository'}
            title={isThai ? 'เปิด GitHub repository' : 'Open GitHub repository'}
          >
            <GitHubIcon />
          </a>
          <SiteLocaleSwitch />
          <SiteThemeSwitch />
          <details
            className="site-mobile-menu"
            ref={mobileMenuRef}
            onKeyDown={(event) => {
              if (event.key !== 'Escape' || !mobileMenuRef.current?.open) return
              mobileMenuRef.current.open = false
              mobileMenuRef.current.querySelector('summary')?.focus()
            }}
          >
            <summary>
              <span className="site-visually-hidden">
                {isThai ? 'เปิดเมนูนำทาง' : 'Navigation menu'}
              </span>
              <span className="site-menu-glyph" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </summary>
            <div className="site-mobile-menu-panel">
              <nav aria-label={isThai ? 'เมนูมือถือ' : 'Mobile navigation'}>
                {HEADER_NAVIGATION.map((item) => {
                  const isCurrent = isPrimaryNavigationCurrent(item.href, pathname)

                  return (
                    <Link
                      aria-current={isCurrent ? 'page' : undefined}
                      key={item.href}
                      to={localePath(item.href)}
                    >
                      {item.label[locale]}
                    </Link>
                  )
                })}
                <a
                  href="https://github.com/mahirocoko/mahirocoko-ui"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub <span aria-hidden="true">↗</span>
                </a>
              </nav>
            </div>
          </details>
        </div>
      </div>
    </header>
  )
}

const SiteFooter = () => {
  const { locale, localePath, isThai } = useAppI18n()

  return (
    <footer className="site-chrome-footer">
      <div className="site-rail site-footer-directory">
        <section className="site-footer-brand" aria-labelledby="footer-brand-title">
          <div>
            <BrandMark />
            <h2 id="footer-brand-title">mahirocoko/ui</h2>
          </div>
          <p>
            {isThai
              ? 'ชั้น UI สำหรับแชร์ behavior ที่ใช้ซ้ำได้ ตรวจสอบการตัดสินใจเรื่องธีม และปล่อยให้แต่ละ product ดูแล composition ของตัวเอง'
              : 'A React quality layer for reusable behavior, inspectable theme decisions, and product-owned composition.'}
          </p>
          <span>
            {isThai
              ? 'Foundation prototype · ยังไม่เผยแพร่เป็น package'
              : 'Foundation prototype · not published'}
          </span>
        </section>

        {FOOTER_GROUPS.map((group) => (
          <nav key={group.label.en} aria-label={`${group.label[locale]} links`}>
            <h2>{group.label[locale]}</h2>
            {group.links.map((link) => (
              <Link key={link.href} to={localePath(link.href)}>
                {link.label[locale]}
              </Link>
            ))}
          </nav>
        ))}
      </div>

      <div className="site-rail site-footer-wordmark" aria-hidden="true">
        mahirocoko/ui
      </div>
    </footer>
  )
}

export { SiteFooter, SiteHeader }
