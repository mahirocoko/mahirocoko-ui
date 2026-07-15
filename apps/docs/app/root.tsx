import { compileInlineStyleObject } from '@mahirocoko/theme'
import { DEFAULT_THEME, UI_COMPONENT_THEMES } from '@mahirocoko/ui'
import type { CSSProperties } from 'react'
import { isRouteErrorResponse, Links, Meta, Outlet, Scripts, ScrollRestoration } from 'react-router'
import type { Route } from './+types/root'
import './app.css'

const initialThemeStyle = compileInlineStyleObject(DEFAULT_THEME, {
  mode: 'light',
  density: 'comfortable',
  components: UI_COMPONENT_THEMES,
}) as CSSProperties

export const meta: Route.MetaFunction = () => [
  { title: 'mahirocoko/ui · foundation lab' },
  {
    name: 'description',
    content: 'Foundation, theme, and interaction evidence for mahirocoko/ui.',
  },
]

export const links: Route.LinksFunction = () => [
  { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
]

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-mahiro-theme={DEFAULT_THEME.id}
      data-mahiro-mode="light"
      data-mahiro-density="comfortable"
      style={initialThemeStyle}
    >
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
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
      <h1>Unable to render this evidence route.</h1>
      <p>{message}</p>
      <a href="/">Return to the foundation index</a>
    </main>
  )
}
