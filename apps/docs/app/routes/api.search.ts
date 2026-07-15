import { createFromSource } from 'fumadocs-core/search/server'
import { source } from '@/lib/source'
import type { Route } from './+types/api.search'

const search = createFromSource(source, { language: 'english' })

export async function loader({ request }: Route.LoaderArgs) {
  return search.GET(request)
}
