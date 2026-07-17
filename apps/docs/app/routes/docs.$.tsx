import browserCollections from 'collections/browser'
import { useFumadocsLoader } from 'fumadocs-core/source/client'
import { AnchorProvider } from 'fumadocs-core/toc'
import { DocsNavigation } from '@/components/docs/docs-navigation'
import {
  DocsBreadcrumb,
  DocsPageFooter,
  DocsPageNavigationProvider,
} from '@/components/docs/docs-page-navigation'
import {
  DocsMobileTableOfContents,
  DocsTableOfContents,
} from '@/components/docs/docs-table-of-contents'
import { mdxComponents } from '@/components/mdx'
import { useAppI18n } from '@/lib/i18n'
import { source } from '@/lib/source'
import type { Route } from './+types/docs.$'

export async function loader({ params }: Route.LoaderArgs) {
  if (params.lang && params.lang !== 'th' && params.lang !== 'en') {
    throw new Response('Document not found', { status: 404 })
  }
  const slugs = (params['*'] ?? '').split('/').filter(Boolean)
  const locale = params.lang === 'en' ? 'en' : 'th'
  const page = source.getPage(slugs, locale)
  if (!page) throw new Response('Document not found', { status: 404 })

  return {
    path: page.path,
    pageTree: await source.serializePageTree(source.getPageTree(locale)),
  }
}

const content = browserCollections.docs.createClientLoader({
  component({ toc, frontmatter, default: MDX }) {
    const { isThai } = useAppI18n()

    return (
      <AnchorProvider toc={toc} single>
        {toc.length > 0 ? <DocsMobileTableOfContents toc={toc} /> : null}
        <article className="docs-article" lang={isThai ? 'th' : 'en'}>
          <title>{frontmatter.title}</title>
          {frontmatter.description ? (
            <meta name="description" content={frontmatter.description} />
          ) : null}
          <DocsBreadcrumb />
          <header>
            <h1>{frontmatter.title}</h1>
            {frontmatter.description ? (
              <p className="docs-description">{frontmatter.description}</p>
            ) : null}
          </header>
          <div className="docs-body">
            <MDX components={mdxComponents} />
          </div>
          <DocsPageFooter />
        </article>
        {toc.length > 0 ? <DocsTableOfContents toc={toc} /> : null}
      </AnchorProvider>
    )
  },
})

export default function DocsRoute({ loaderData }: Route.ComponentProps) {
  const { path, pageTree } = useFumadocsLoader(loaderData)
  const { isThai } = useAppI18n()

  return (
    <div className="site-rail docs-shell">
      <aside className="docs-nav" aria-label={isThai ? 'เมนูเอกสาร' : 'Documentation sidebar'}>
        <DocsNavigation />
      </aside>
      <main className="docs-main">
        <DocsPageNavigationProvider tree={pageTree}>
          {content.useContent(path)}
        </DocsPageNavigationProvider>
      </main>
    </div>
  )
}
