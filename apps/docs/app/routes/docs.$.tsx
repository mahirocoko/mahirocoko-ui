import browserCollections from 'collections/browser'
import { useFumadocsLoader } from 'fumadocs-core/source/client'
import { mdxComponents } from '@/components/mdx'
import { PageTree } from '@/components/page-tree'
import { source } from '@/lib/source'
import type { Route } from './+types/docs.$'

export async function loader({ params }: Route.LoaderArgs) {
  const slugs = (params['*'] ?? '').split('/').filter(Boolean)
  const page = source.getPage(slugs)
  if (!page) throw new Response('Document not found', { status: 404 })

  return {
    path: page.path,
    pageTree: await source.serializePageTree(source.getPageTree()),
  }
}

const content = browserCollections.docs.createClientLoader({
  component({ toc, frontmatter, default: MDX }) {
    return (
      <>
        <article className="docs-article">
          <title>{frontmatter.title}</title>
          {frontmatter.description ? (
            <meta name="description" content={frontmatter.description} />
          ) : null}
          <header>
            <p className="eyebrow">Decision documentation</p>
            <h1>{frontmatter.title}</h1>
            {frontmatter.description ? (
              <p className="docs-description">{frontmatter.description}</p>
            ) : null}
          </header>
          <div className="docs-body">
            <MDX components={mdxComponents} />
          </div>
        </article>
        <aside className="docs-toc" aria-label="On this page">
          <p className="toc-title">On this page</p>
          <ul className="toc-list">
            {toc.map((item) => (
              <li
                key={item.url}
                style={{ paddingInlineStart: `${Math.max(0, item.depth - 2) * 10}px` }}
              >
                <a href={item.url}>{item.title}</a>
              </li>
            ))}
          </ul>
        </aside>
      </>
    )
  },
})

export default function DocsRoute({ loaderData }: Route.ComponentProps) {
  const { path, pageTree } = useFumadocsLoader(loaderData)

  return (
    <div className="docs-shell">
      <aside className="docs-nav">
        <p className="docs-nav-header">Documentation</p>
        <div className="docs-nav-desktop">
          <PageTree tree={pageTree} />
        </div>
        <details className="docs-nav-mobile">
          <summary>Browse documentation</summary>
          <PageTree tree={pageTree} />
        </details>
      </aside>
      <main>{content.useContent(path)}</main>
    </div>
  )
}
