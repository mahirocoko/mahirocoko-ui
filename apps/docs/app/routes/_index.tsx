import { DocsHome } from '@/components/site/docs-home'
import '@/styles/docs-app.css'
import type { Route } from './+types/_index'

export const meta: Route.MetaFunction = () => [
  { title: 'mahirocoko/ui · private React quality layer' },
  {
    name: 'description',
    content:
      'An inspectable private React component, theme, and recipe system for Mahiro projects.',
  },
]

export default function IndexRoute() {
  return <DocsHome />
}
