import { ComponentCatalog } from '@/components/component-catalog/component-catalog'
import type { Route } from './+types/components'

export function loader({ params }: Route.LoaderArgs) {
  if (params.lang && params.lang !== 'th' && params.lang !== 'en') {
    throw new Response('Not found', { status: 404 })
  }
  return null
}

export const meta: Route.MetaFunction = ({ params }) => [
  { title: `${params.lang === 'en' ? 'Components' : 'คอมโพเนนต์'} · mahirocoko/ui` },
  {
    name: 'description',
    content:
      params.lang === 'en'
        ? 'The current Button, Text Field, Select, Dialog, Tabs, and Collapsible contracts in @mahirocoko/ui.'
        : 'เอกสาร Button, Text Field, Select, Dialog, Tabs และ Collapsible ที่ @mahirocoko/ui ใช้งานอยู่ตอนนี้',
  },
]

export default function ComponentsRoute() {
  return <ComponentCatalog />
}
