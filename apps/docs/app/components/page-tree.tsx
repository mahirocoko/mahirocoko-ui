import type { Node, Root } from 'fumadocs-core/page-tree'
import { Link } from 'react-router'

interface PageTreeProps {
  tree: Root
}

function TreeNode({ node }: { node: Node }) {
  if (node.type === 'separator') {
    return <li className="page-tree-separator">{node.name}</li>
  }

  if (node.type === 'folder') {
    return (
      <li>
        <div className="page-tree-folder">
          {node.index ? <Link to={node.index.url}>{node.name}</Link> : node.name}
        </div>
        <ul>
          {node.children.map((child, index) => (
            <TreeNode key={child.$id ?? `${child.type}-${index}`} node={child} />
          ))}
        </ul>
      </li>
    )
  }

  return (
    <li>
      <Link to={node.url}>{node.name}</Link>
    </li>
  )
}

export function PageTree({ tree }: PageTreeProps) {
  return (
    <ul className="page-tree">
      {tree.children.map((node, index) => (
        <TreeNode key={node.$id ?? `${node.type}-${index}`} node={node} />
      ))}
    </ul>
  )
}
