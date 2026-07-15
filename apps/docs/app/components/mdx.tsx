import type { MDXComponents } from 'mdx/types'
import { Link } from 'react-router'

export function getMDXComponents(components?: MDXComponents): MDXComponents {
  return {
    a: ({ href, ...props }) => {
      if (href?.startsWith('/')) return <Link to={href} {...props} />
      return <a href={href} {...props} />
    },
    ...components,
  }
}

export const mdxComponents = getMDXComponents()

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>
}
