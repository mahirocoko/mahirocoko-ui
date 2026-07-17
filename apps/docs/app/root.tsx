import { compileInlineStyleObject } from '@mahirocoko/theme'
import { UI_COMPONENT_THEMES } from '@mahirocoko/ui'
import { type CSSProperties, useEffect } from 'react'
import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useParams,
} from 'react-router'
import { SiteFooter, SiteHeader } from '@/components/site/site-chrome'
import { APP_THEME, APP_THEME_STORAGE_KEY } from '@/lib/app-theme'
import { AppI18nProvider, getAppLocale, useAppI18n } from '@/lib/i18n'
import type { Route } from './+types/root'
import './app.css'

const initialThemeStyle = compileInlineStyleObject(APP_THEME, {
  mode: 'dark',
  density: 'comfortable',
  components: UI_COMPONENT_THEMES,
}) as CSSProperties

const lightThemeStyle = compileInlineStyleObject(APP_THEME, {
  mode: 'light',
  density: 'comfortable',
  components: UI_COMPONENT_THEMES,
})

const themeBootScript = `(()=>{try{if(localStorage.getItem(${JSON.stringify(APP_THEME_STORAGE_KEY)})!=="light")return;const root=document.documentElement;root.dataset.mahiroMode="light";const values=${JSON.stringify(lightThemeStyle)};for(const [name,value] of Object.entries(values))root.style.setProperty(name,value)}catch{}})()`

export const meta: Route.MetaFunction = () => [
  { title: 'mahirocoko/ui · ระบบคอมโพเนนต์ React' },
  {
    name: 'description',
    content: 'เอกสารอ้างอิงคอมโพเนนต์และระบบธีมของ mahirocoko/ui',
  },
]

export const links: Route.LinksFunction = () => [
  { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
]

const AppFrame = ({ children }: { children: React.ReactNode }) => {
  const { isThai } = useAppI18n()

  return (
    <>
      <a className="site-skip-link" href="#main-content">
        {isThai ? 'ข้ามไปยังเนื้อหา' : 'Skip to content'}
      </a>
      <SiteHeader />
      <div className="site-route-content" id="main-content">
        {children}
      </div>
      <SiteFooter />
    </>
  )
}

export function Layout({ children }: { children: React.ReactNode }) {
  const params = useParams()
  const locale = getAppLocale(params.lang)

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      data-mahiro-theme={APP_THEME.id}
      data-mahiro-mode="dark"
      data-mahiro-density="comfortable"
      style={initialThemeStyle}
    >
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </head>
      <body>
        <AppI18nProvider>
          <AppFrame>{children}</AppFrame>
        </AppI18nProvider>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  )
}

export default function App() {
  useEffect(() => {
    document.documentElement.dataset.appHydrated = 'true'
    return () => {
      delete document.documentElement.dataset.appHydrated
    }
  }, [])

  return <Outlet />
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const { isThai, localePath } = useAppI18n()
  const status = isRouteErrorResponse(error) ? error.status : 500
  const message = isRouteErrorResponse(error)
    ? error.statusText || 'The requested page is unavailable.'
    : 'The application encountered an unexpected error.'

  return (
    <main className="error-page">
      <p className="eyebrow">{isThai ? `ข้อผิดพลาด ${status}` : `Error ${status}`}</p>
      <h1>{isThai ? 'เปิดหน้านี้ไม่ได้' : 'Unable to render this page.'}</h1>
      <p>{isThai ? 'หน้านี้ไม่มีอยู่หรือเกิดข้อผิดพลาดระหว่างโหลดข้อมูล' : message}</p>
      <a href={localePath('/')}>{isThai ? 'กลับไปที่ mahirocoko/ui' : 'Return to mahirocoko/ui'}</a>
    </main>
  )
}
