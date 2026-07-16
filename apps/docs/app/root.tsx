import { compileInlineStyleObject } from '@mahirocoko/theme'
import { UI_COMPONENT_THEMES } from '@mahirocoko/ui'
import type { CSSProperties } from 'react'
import { isRouteErrorResponse, Links, Meta, Outlet, Scripts, ScrollRestoration } from 'react-router'
import { SiteFooter, SiteHeader } from '@/components/site/site-chrome'
import { APP_THEME, APP_THEME_STORAGE_KEY } from '@/lib/app-theme'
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
  { title: 'mahirocoko/ui · private React system' },
  {
    name: 'description',
    content: 'Documentation, theme resolution, and interaction evidence for mahirocoko/ui.',
  },
]

export const links: Route.LinksFunction = () => [
  { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
]

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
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
        <SiteHeader />
        <div className="site-route-content">{children}</div>
        <SiteFooter />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  )
}

export default function App() {
  return <Outlet />
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const status = isRouteErrorResponse(error) ? error.status : 500
  const message = isRouteErrorResponse(error)
    ? error.statusText || 'The requested page is unavailable.'
    : 'The application encountered an unexpected error.'

  return (
    <main className="error-page">
      <p className="eyebrow">Error {status}</p>
      <h1>Unable to render this page.</h1>
      <p>{message}</p>
      <a href="/">Return to mahirocoko/ui</a>
    </main>
  )
}
