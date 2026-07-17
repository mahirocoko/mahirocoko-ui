import type { MDXComponents } from 'mdx/types'
import type { ComponentProps } from 'react'
import { Link } from 'react-router'
import { ComponentExample } from '@/components/component-docs/component-example'
import { useAppI18n } from '@/lib/i18n'

const MdxLink = ({ href, ...props }: ComponentProps<'a'>) => {
  const { localePath } = useAppI18n()
  if (href?.startsWith('/')) return <Link to={localePath(href)} {...props} />
  return <a href={href} {...props} />
}

const MdxTable = (props: ComponentProps<'table'>) => {
  const { isThai } = useAppI18n()

  return (
    <section
      className="docs-table-scroll"
      aria-label={isThai ? 'ตารางเอกสารที่เลื่อนได้' : 'Scrollable documentation table'}
      // biome-ignore lint/a11y/noNoninteractiveTabindex: The table region needs keyboard access when it overflows on narrow screens.
      tabIndex={0}
    >
      <table {...props} />
    </section>
  )
}

const MdxHeading = ({ level, id, children, ...props }: ComponentProps<'h2'> & { level: 2 | 3 }) => {
  const { isThai } = useAppI18n()
  const content = (
    <>
      <span>{children}</span>
      {id ? (
        <a
          className="docs-heading-anchor"
          href={`#${id}`}
          aria-label={isThai ? 'ลิงก์ไปยังหัวข้อนี้' : 'Link to this section'}
        >
          #
        </a>
      ) : null}
    </>
  )

  return level === 2 ? (
    <h2 id={id} {...props}>
      {content}
    </h2>
  ) : (
    <h3 id={id} {...props}>
      {content}
    </h3>
  )
}

export function getMDXComponents(components?: MDXComponents): MDXComponents {
  return {
    a: MdxLink,
    table: MdxTable,
    h2: (props) => <MdxHeading level={2} {...props} />,
    h3: (props) => <MdxHeading level={3} {...props} />,
    ComponentExample,
    ...components,
  }
}

export const mdxComponents = getMDXComponents()

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>
}
