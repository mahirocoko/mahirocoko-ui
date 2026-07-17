import { createContext, type ReactNode, use, useCallback, useMemo } from 'react'
import { useLocation, useNavigate } from 'react-router'

type AppLocale = 'th' | 'en'

interface IAppI18nContext {
  locale: AppLocale
  isThai: boolean
  localePath: (href: string) => string
  setLocale: (locale: AppLocale) => void
}

const AppI18nContext = createContext<IAppI18nContext | null>(null)

const getAppLocale = (value?: string): AppLocale => (value === 'en' ? 'en' : 'th')

const stripLocalePrefix = (pathname: string) => {
  const stripped = pathname.replace(/^\/en(?=\/|$)/, '')
  return stripped || '/'
}

const isLocalizedPath = (pathname: string) =>
  pathname === '/' ||
  pathname === '/components' ||
  pathname.startsWith('/components/') ||
  pathname === '/docs' ||
  pathname.startsWith('/docs/')

const localizePath = (href: string, locale: AppLocale) => {
  if (!href.startsWith('/') || href.startsWith('//')) return href

  const match = href.match(/^([^?#]*)(.*)$/)
  const pathname = stripLocalePrefix(match?.[1] || '/')
  const suffix = match?.[2] ?? ''
  if (!isLocalizedPath(pathname)) return `${pathname}${suffix}`
  return `${locale === 'en' ? `/en${pathname === '/' ? '' : pathname}` : pathname}${suffix}`
}

const AppI18nProvider = ({ children }: { children: ReactNode }) => {
  const { pathname, search, hash } = useLocation()
  const navigate = useNavigate()
  const locale = getAppLocale(pathname.split('/').filter(Boolean)[0])
  const localePath = useCallback((href: string) => localizePath(href, locale), [locale])
  const setLocale = useCallback(
    (nextLocale: AppLocale) => {
      navigate(`${localizePath(pathname, nextLocale)}${search}${hash}`)
    },
    [hash, navigate, pathname, search],
  )
  const value = useMemo<IAppI18nContext>(
    () => ({ locale, isThai: locale === 'th', localePath, setLocale }),
    [locale, localePath, setLocale],
  )

  return <AppI18nContext value={value}>{children}</AppI18nContext>
}

const useAppI18n = () => {
  const context = use(AppI18nContext)
  if (!context) throw new Error('useAppI18n must be used inside AppI18nProvider.')
  return context
}

export type { AppLocale }
export { AppI18nProvider, getAppLocale, localizePath, stripLocalePrefix, useAppI18n }
