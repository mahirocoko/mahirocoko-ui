import { useState } from 'react'
import { Link, useLocation } from 'react-router'
import { Collapsible } from '@/lib/foundation'
import { stripLocalePrefix, useAppI18n } from '@/lib/i18n'

const SIDEBAR_GROUPS = [
  {
    label: { th: 'เริ่มต้นใช้งาน', en: 'Getting started' },
    links: [
      { label: { th: 'บทนำ', en: 'Introduction' }, href: '/docs' },
      { label: { th: 'Component contract', en: 'Component contract' }, href: '/docs/contract' },
      { label: { th: 'Theme contract', en: 'Theme contract' }, href: '/docs/theme' },
    ],
  },
  {
    label: { th: 'Actions', en: 'Actions' },
    links: [{ label: { th: 'Button', en: 'Button' }, href: '/docs/components/button' }],
  },
  {
    label: { th: 'Forms', en: 'Forms' },
    links: [
      { label: { th: 'Text Field', en: 'Text Field' }, href: '/docs/components/text-field' },
      { label: { th: 'Select', en: 'Select' }, href: '/docs/components/select' },
    ],
  },
  {
    label: { th: 'Overlays', en: 'Overlays' },
    links: [{ label: { th: 'Dialog', en: 'Dialog' }, href: '/docs/components/dialog' }],
  },
  {
    label: { th: 'Navigation', en: 'Navigation' },
    links: [{ label: { th: 'Tabs', en: 'Tabs' }, href: '/docs/components/tabs' }],
  },
  {
    label: { th: 'Disclosure', en: 'Disclosure' },
    links: [
      { label: { th: 'Collapsible', en: 'Collapsible' }, href: '/docs/components/collapsible' },
    ],
  },
  {
    label: { th: 'หลักฐาน', en: 'Evidence' },
    links: [
      { label: { th: 'ผลการเลือก Foundation', en: 'Foundation result' }, href: '/docs/results' },
      {
        label: { th: 'Visual candidates ที่ไม่ผ่าน', en: 'Rejected visual candidates' },
        href: '/docs/visual-candidates',
      },
    ],
  },
] as const

const DocsSidebarLinks = ({ onNavigate }: { onNavigate?: () => void }) => {
  const { pathname } = useLocation()
  const { locale, localePath } = useAppI18n()
  const currentPath = stripLocalePrefix(pathname)

  return (
    <div className="docs-sidebar-groups">
      {SIDEBAR_GROUPS.map((group) => (
        <section className="docs-sidebar-group" key={group.label.en}>
          <h2>{group.label[locale]}</h2>
          <ul>
            {group.links.map((link) => (
              <li key={link.href}>
                <Link
                  to={localePath(link.href)}
                  aria-current={currentPath === link.href ? 'page' : undefined}
                  onClick={onNavigate}
                >
                  {link.label[locale]}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

const DocsNavigation = () => {
  const { isThai } = useAppI18n()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      <nav className="docs-nav-desktop" aria-label={isThai ? 'หน้าเอกสาร' : 'Documentation pages'}>
        <DocsSidebarLinks />
      </nav>
      <Collapsible
        className="docs-nav-mobile"
        trigger={isThai ? 'เลือกหน้าเอกสาร' : 'Browse documentation'}
        open={mobileOpen}
        onOpenChange={setMobileOpen}
      >
        <nav aria-label={isThai ? 'หน้าเอกสาร' : 'Documentation pages'}>
          <DocsSidebarLinks onNavigate={() => setMobileOpen(false)} />
        </nav>
      </Collapsible>
    </>
  )
}

export { DocsNavigation }
