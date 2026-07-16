import { Link } from 'react-router'
import { FOUNDATION_NAME } from '@/lib/foundation'

interface EvidenceHeaderProps {
  label: string
}

export function EvidenceHeader({ label }: EvidenceHeaderProps) {
  return (
    <aside className="route-context-bar" aria-label="Evidence context">
      <div className="route-context-inner">
        <span>
          Lab / {label} / {FOUNDATION_NAME}
        </span>
        <nav aria-label="Evidence sections">
          <Link to="/workspace/settings">Workspace</Link>
          <Link to="/contract-lab">States</Link>
          <Link to="/theme-editor">Theme</Link>
          <Link to="/specimen">Components</Link>
        </nav>
      </div>
    </aside>
  )
}
