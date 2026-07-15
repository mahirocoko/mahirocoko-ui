import { Link } from 'react-router'
import type { Route } from './+types/_index'

export const meta: Route.MetaFunction = () => [{ title: 'Foundation lab · mahirocoko/ui' }]

const evidence = [
  {
    href: '/workspace/settings',
    index: '01',
    title: 'Workspace Settings',
    description:
      'Native form submission, route pending state, server errors, and destructive confirmation.',
  },
  {
    href: '/contract-lab',
    index: '02',
    title: 'Contract Lab',
    description:
      'Frozen component states and interaction contracts for the selected Base UI foundation.',
  },
  {
    href: '/theme-editor',
    index: '03',
    title: 'Theme Editor',
    description: 'Global, semantic, and component token inheritance with deterministic exports.',
  },
  {
    href: '/docs',
    index: '04',
    title: 'Methodology',
    description: 'Fumadocs-backed decision records, hard gates, measurements, and results.',
  },
  {
    href: '/specimen',
    index: '05',
    title: 'Component specimen',
    description: 'The typography, anatomy, responsive geometry, and complete state gate.',
  },
  {
    href: '/visual/a',
    index: '06',
    title: 'Rejected round 1',
    description: 'The superseded A/B/C comparison retained as evidence, not a baseline.',
  },
]

export default function IndexRoute() {
  return (
    <>
      <header className="site-header">
        <strong>mahirocoko/ui</strong>
        <nav aria-label="Primary navigation">
          <Link to="/workspace/settings">Settings proof</Link>
          <Link to="/theme-editor">Theme</Link>
          <Link to="/specimen">Specimen</Link>
          <Link to="/docs">Docs</Link>
        </nav>
      </header>
      <main className="page-shell">
        <p className="eyebrow">Base UI selected · visual direction still open</p>
        <h1>One owned contract. Evidence before visual preference.</h1>
        <p className="page-intro">
          This internal application now dogfoods the selected Base UI implementation while
          preserving the theme compiler, Workspace Settings flow, and browser-quality gates that
          chose it.
        </p>
        <div className="evidence-grid">
          {evidence.map((item) => (
            <Link className="evidence-link" key={item.href} to={item.href}>
              <span>{item.index}</span>
              <strong>{item.title}</strong>
              <p>{item.description}</p>
            </Link>
          ))}
        </div>
      </main>
    </>
  )
}
