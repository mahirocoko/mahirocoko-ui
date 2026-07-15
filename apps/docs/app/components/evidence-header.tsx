import { Link } from 'react-router'
import { FOUNDATION_NAME } from '@/lib/foundation'

interface EvidenceHeaderProps {
  label: string
}

export function EvidenceHeader({ label }: EvidenceHeaderProps) {
  return (
    <header className="site-header">
      <Link to="/">
        <strong>mahirocoko/ui</strong>
      </Link>
      <nav aria-label="Evidence navigation">
        <span>
          {label} · {FOUNDATION_NAME}
        </span>
        <Link to="/workspace/settings">Settings</Link>
        <Link to="/contract-lab">States</Link>
        <Link to="/theme-editor">Theme</Link>
        <Link to="/specimen">Specimen</Link>
        <Link to="/docs">Docs</Link>
      </nav>
    </header>
  )
}
