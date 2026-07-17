import { createFromSource } from 'fumadocs-core/search/server'
import { source } from '@/lib/source'
import type { Route } from './+types/api.search'

const thaiSegmenter = new Intl.Segmenter('th', { granularity: 'word' })
const thaiTokenizer = {
  language: 'english',
  normalizationCache: new Map<string, string>(),
  tokenize(raw: string) {
    const tokens = Array.from(thaiSegmenter.segment(raw.toLocaleLowerCase('th')))
      .filter((segment) => segment.isWordLike)
      .map((segment) => segment.segment.normalize('NFC').trim())
      .filter(Boolean)
    return Array.from(new Set(tokens))
  },
}

const search = createFromSource(source, {
  localeMap: {
    en: 'english',
    th: { tokenizer: thaiTokenizer },
  },
})

export async function loader({ request }: Route.LoaderArgs) {
  return search.GET(request)
}
