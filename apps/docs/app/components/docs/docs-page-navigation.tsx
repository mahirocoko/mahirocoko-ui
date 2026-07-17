import { getBreadcrumbItems } from 'fumadocs-core/breadcrumb'
import { findNeighbour, type Root } from 'fumadocs-core/page-tree'
import { createContext, type ReactNode, use, useMemo } from 'react'
import { Link, useLocation } from 'react-router'
import { useAppI18n } from '@/lib/i18n'

const DocsPageTreeContext = createContext<Root | null>(null)

const useDocsPageTree = () => {
  const tree = use(DocsPageTreeContext)
  if (!tree) throw new Error('Docs page navigation requires a page tree provider.')
  return tree
}

const DocsPageNavigationProvider = ({ tree, children }: { tree: Root; children: ReactNode }) => (
  <DocsPageTreeContext value={tree}>{children}</DocsPageTreeContext>
)

const DocsBreadcrumb = () => {
  const { isThai } = useAppI18n()
  const tree = useDocsPageTree()
  const { pathname } = useLocation()
  const items = useMemo(
    () => getBreadcrumbItems(pathname, tree, { includePage: true }),
    [pathname, tree],
  )

  if (items.length < 2) return null

  return (
    <nav className="docs-breadcrumb" aria-label={isThai ? 'เส้นทางหน้าเอกสาร' : 'Breadcrumb'}>
      <ol>
        {items.map((item, index) => {
          const current = index === items.length - 1
          return (
            <li key={`${item.url ?? 'current'}-${index}`}>
              {index > 0 ? <span aria-hidden="true">/</span> : null}
              {item.url && !current ? (
                <Link to={item.url}>{item.name}</Link>
              ) : (
                <span aria-current={current ? 'page' : undefined}>{item.name}</span>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

const DocsPageFooter = () => {
  const { isThai } = useAppI18n()
  const tree = useDocsPageTree()
  const { pathname } = useLocation()
  const { previous, next } = useMemo(() => findNeighbour(tree, pathname), [pathname, tree])

  if (!previous && !next) return null

  return (
    <nav
      className="docs-page-footer"
      aria-label={isThai ? 'หน้าเอกสารก่อนหน้าและถัดไป' : 'Previous and next documentation pages'}
    >
      {previous ? (
        <Link className="docs-page-footer-link" data-direction="previous" to={previous.url}>
          <span aria-hidden="true">←</span>
          <small>{isThai ? 'ก่อนหน้า' : 'Previous'}</small>
          <strong>{previous.name}</strong>
          {previous.description ? <p>{previous.description}</p> : null}
        </Link>
      ) : null}
      {next ? (
        <Link className="docs-page-footer-link" data-direction="next" to={next.url}>
          <span aria-hidden="true">→</span>
          <small>{isThai ? 'ถัดไป' : 'Next'}</small>
          <strong>{next.name}</strong>
          {next.description ? <p>{next.description}</p> : null}
        </Link>
      ) : null}
    </nav>
  )
}

export { DocsBreadcrumb, DocsPageFooter, DocsPageNavigationProvider }
