import { docs } from 'collections/server'
import { loader } from 'fumadocs-core/source'
import { docsI18n } from './fumadocs-i18n'

export const source = loader({
  source: docs.toFumadocsSource(),
  baseUrl: '/docs',
  i18n: docsI18n,
})
