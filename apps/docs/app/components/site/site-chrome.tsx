import { applyThemeToElement, type ThemeMode, type ThemeRuntimeHandle } from '@mahirocoko/theme'
import { UI_COMPONENT_THEMES } from '@mahirocoko/ui'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router'
import { APP_THEME, APP_THEME_STORAGE_KEY } from '@/lib/app-theme'

const HEADER_NAVIGATION = [
  { href: '/docs', label: 'Docs', secondary: false },
  { href: '/specimen', label: 'Components', secondary: false },
  { href: '/theme-editor', label: 'Theme', secondary: true },
  { href: '/workspace/settings', label: 'Workspace', secondary: true },
  { href: '/contract-lab', label: 'Evidence', secondary: true },
] as const

const FOOTER_GROUPS = [
  {
    label: 'System',
    links: [
      { label: 'Documentation', href: '/docs' },
      { label: 'Theme model', href: '/docs/theme' },
      { label: 'Components', href: '/specimen' },
      { label: 'Workspace recipe', href: '/workspace/settings' },
    ],
  },
  {
    label: 'Workbench',
    links: [
      { label: 'Theme editor', href: '/theme-editor' },
      { label: 'Interaction contract', href: '/contract-lab' },
      { label: 'Foundation result', href: '/docs/results' },
      { label: 'Visual archive', href: '/docs/visual-candidates' },
    ],
  },
  {
    label: 'Current scope',
    links: [
      { label: 'Button', href: '/specimen#button' },
      { label: 'TextField', href: '/specimen#field' },
      { label: 'Select', href: '/specimen#select' },
      { label: 'Dialog', href: '/specimen#dialog' },
    ],
  },
] as const

function BrandMark() {
  return (
    <span className="site-brand-mark" aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
    </span>
  )
}

function SunIcon() {
  return (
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
}

function MoonIcon() {
  return (
    <svg className="site-theme-icon-moon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M16.35 12.16A6.7 6.7 0 0 1 7.84 3.65a6.7 6.7 0 1 0 8.51 8.51Z"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  )
}

function currentAppMode(): ThemeMode {
  return document.documentElement.dataset.mahiroMode === 'light' ? 'light' : 'dark'
}

function SiteThemeSwitch() {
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
    setAnnouncement(`${nextMode === 'light' ? 'Light' : 'Dark'} mode enabled`)
  }

  return (
    <>
      <button
        className="site-theme-switch"
        type="button"
        aria-label={`Switch to ${mode === 'dark' ? 'light' : 'dark'} mode`}
        aria-pressed={mode === 'light'}
        title={`Switch to ${mode === 'dark' ? 'light' : 'dark'} mode`}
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

function SiteHeader() {
  return (
    <header className="site-chrome-header">
      <div className="site-chrome-rail site-chrome-header-inner">
        <Link className="site-chrome-brand" to="/" aria-label="mahirocoko UI home">
          <BrandMark />
          <strong>mahirocoko/ui</strong>
        </Link>

        <nav className="site-desktop-nav" aria-label="Primary navigation">
          {HEADER_NAVIGATION.map((item) => (
            <NavLink data-secondary={item.secondary || undefined} key={item.href} to={item.href}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="site-header-actions">
          <div className="site-chrome-meta">
            <span>Private</span>
            <span>React 19</span>
          </div>
          <SiteThemeSwitch />
          <details className="site-mobile-menu">
            <summary>
              <span className="site-visually-hidden">Open navigation</span>
              <span className="site-menu-glyph" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </summary>
            <div className="site-mobile-menu-panel">
              <nav aria-label="Mobile navigation">
                {HEADER_NAVIGATION.map((item) => (
                  <NavLink key={item.href} to={item.href}>
                    {item.label}
                  </NavLink>
                ))}
              </nav>
              <p>Private foundation / React 19</p>
            </div>
          </details>
        </div>
      </div>
    </header>
  )
}

function SiteFooter() {
  return (
    <footer className="site-chrome-footer">
      <div className="site-chrome-rail site-footer-directory">
        <section className="site-footer-brand" aria-labelledby="footer-brand-title">
          <div>
            <BrandMark />
            <h2 id="footer-brand-title">mahirocoko/ui</h2>
          </div>
          <p>
            A private React quality layer for reusable behavior, inspectable theme decisions, and
            product-owned composition.
          </p>
          <span>Foundation prototype · not published</span>
        </section>

        {FOOTER_GROUPS.map((group) => (
          <nav key={group.label} aria-label={`${group.label} links`}>
            <h2>{group.label}</h2>
            {group.links.map((link) => (
              <Link key={link.href} to={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>
        ))}
      </div>

      <div className="site-chrome-rail site-footer-wordmark" aria-hidden="true">
        mahirocoko/ui
      </div>
    </footer>
  )
}

export { SiteFooter, SiteHeader }
