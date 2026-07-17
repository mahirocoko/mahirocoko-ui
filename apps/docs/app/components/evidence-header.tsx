import { Link } from 'react-router'
import { FOUNDATION_NAME } from '@/lib/foundation'

interface IEvidenceHeaderProps {
  label: string
}

const EvidenceHeader = ({ label }: IEvidenceHeaderProps) => (
  <aside className="route-context-bar" aria-label="Workbench context">
    <div className="site-rail route-context-inner">
      <span>
        Workbench / {label} / {FOUNDATION_NAME}
      </span>
      <nav aria-label="Workbench sections">
        <Link to="/docs">Docs</Link>
        <Link to="/components">Components</Link>
        <Link to="/theme-editor" aria-current="page">
          Theme
        </Link>
      </nav>
    </div>
  </aside>
)

export { EvidenceHeader }
