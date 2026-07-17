import { DocsHome } from '@/components/site/docs-home'
import '@/styles/docs-app.css'
import type { Route } from './+types/_index'

export function loader({ params }: Route.LoaderArgs) {
  if (params.lang && params.lang !== 'th' && params.lang !== 'en') {
    throw new Response('Not found', { status: 404 })
  }
  return null
}

export const meta: Route.MetaFunction = ({ params }) => [
  {
    title:
      params.lang === 'en'
        ? 'mahirocoko/ui · React quality layer'
        : 'mahirocoko/ui · ระบบคอมโพเนนต์ React',
  },
  {
    name: 'description',
    content:
      params.lang === 'en'
        ? 'An inspectable React component and theme system for Mahiro projects.'
        : 'ระบบคอมโพเนนต์และธีม React ที่ตรวจสอบได้สำหรับ project ของ Mahiro',
  },
]

export default function IndexRoute() {
  return <DocsHome />
}
