import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { useAppI18n } from '@/lib/i18n'
import { COMPONENT_CATALOG, type ComponentCatalogId, type IComponentCatalogItem } from './constants'

const normalizeSearch = (value: string) => value.trim().toLocaleLowerCase()

const ComponentCardPreview = ({ id, isThai }: { id: ComponentCatalogId; isThai: boolean }) => {
  if (id === 'button') {
    return (
      <div className="component-card-demo component-card-demo-button" aria-hidden="true">
        <span data-tone="neutral">{isThai ? 'ย้อนกลับ' : 'Secondary'}</span>
        <span data-tone="primary">{isThai ? 'ทำต่อ' : 'Continue'}</span>
      </div>
    )
  }

  if (id === 'text-field') {
    return (
      <div className="component-card-demo component-card-demo-field" aria-hidden="true">
        <span>{isThai ? 'ชื่อ workspace' : 'Workspace name'}</span>
        <i>Mahiro Studio</i>
        <small>{isThai ? 'แสดงในเมนูของ project' : 'Visible in project navigation.'}</small>
      </div>
    )
  }

  if (id === 'select') {
    return (
      <div className="component-card-demo component-card-demo-select" aria-hidden="true">
        <span>{isThai ? 'Framework' : 'Framework'}</span>
        <i>
          React Router <b>⌄</b>
        </i>
        <small>Vite · TanStack Start</small>
      </div>
    )
  }

  if (id === 'tabs') {
    return (
      <div className="component-card-demo component-card-demo-tabs" aria-hidden="true">
        <span>
          <b>{isThai ? 'ตัวอย่าง' : 'Preview'}</b>
          <b>{isThai ? 'โค้ด' : 'Code'}</b>
        </span>
        <i>
          <b />
          <b />
          <b />
        </i>
      </div>
    )
  }

  if (id === 'collapsible') {
    return (
      <div className="component-card-demo component-card-demo-collapsible" aria-hidden="true">
        <span>
          {isThai ? 'ตัวเลือกขั้นสูง' : 'Advanced options'} <b>⌄</b>
        </span>
        <i>
          <b />
          <b />
        </i>
      </div>
    )
  }

  return (
    <div className="component-card-demo component-card-demo-dialog" aria-hidden="true">
      <div>
        <i />
        <strong>{isThai ? 'ตรวจสอบการเปลี่ยนแปลง' : 'Review changes'}</strong>
        <span>{isThai ? 'ยืนยัน action นี้ก่อนทำต่อ' : 'Confirm this action before continuing.'}</span>
        <small>
          <b>{isThai ? 'ยกเลิก' : 'Cancel'}</b>
          <b data-primary>{isThai ? 'ยืนยัน' : 'Confirm'}</b>
        </small>
      </div>
    </div>
  )
}

const ComponentCatalogCard = ({ item }: { item: IComponentCatalogItem }) => {
  const { locale, isThai, localePath } = useAppI18n()

  return (
    <article className="component-catalog-card" data-component={item.id}>
      <div className="component-catalog-preview">
        <div className="component-card-demo-frame">
          <ComponentCardPreview id={item.id} isThai={isThai} />
        </div>
      </div>
      <div className="component-card-copy">
        <header>
          <h2>{item.name}</h2>
          <span className="component-category-badge">{item.category[locale]}</span>
        </header>
        <p>{item.description[locale]}</p>
        <ul className="component-feature-list" aria-label={isThai ? 'ความสามารถ' : 'Features'}>
          {item.features[locale].map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
        <div className="component-source-row">
          <code>{item.sourcePath}</code>
          <span aria-hidden="true">→</span>
        </div>
      </div>
      <Link
        className="component-card-link"
        to={localePath(item.href)}
        aria-label={isThai ? `อ่านเอกสาร ${item.name}` : `Read ${item.name} documentation`}
      />
    </article>
  )
}

const ComponentCatalog = () => {
  const { locale, isThai } = useAppI18n()
  const [query, setQuery] = useState('')
  const normalizedQuery = normalizeSearch(query)
  const visibleComponents = useMemo(
    () =>
      COMPONENT_CATALOG.filter((item) => {
        if (!normalizedQuery) return true
        return [
          item.name,
          item.category[locale],
          item.description[locale],
          item.sourcePath,
          ...item.features[locale],
          ...item.searchTerms[locale],
        ].some((value) => value.toLocaleLowerCase().includes(normalizedQuery))
      }),
    [locale, normalizedQuery],
  )

  return (
    <main className="site-rail components-page">
      <header className="components-intro">
        <div>
          <p className="components-kicker">
            {isThai ? 'แพ็กเกจปัจจุบัน · อ้างอิงจากซอร์สจริง' : 'Current package · source-backed'}
          </p>
          <h1>{isThai ? 'คอมโพเนนต์' : 'Components'}</h1>
          <p>
            {isThai ? (
              <>
                สำรวจ React component ทั้ง 6 ตัวที่ <code>@mahirocoko/ui</code> ใช้งานอยู่ตอนนี้
                แต่ละหน้าเปิดดูตัวอย่าง API, states และ accessibility contract ได้ครบ
              </>
            ) : (
              <>
                Explore the six React contracts currently shipped by <code>@mahirocoko/ui</code>.
                Each entry opens live examples, public API, states, and accessibility notes.
              </>
            )}
          </p>
        </div>

        <label className="components-search">
          <span>{isThai ? 'ค้นหาคอมโพเนนต์' : 'Search components'}</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.currentTarget.value)}
            placeholder={isThai ? 'ค้นหาคอมโพเนนต์' : 'Search components'}
            autoComplete="off"
          />
        </label>

        <p className="components-result-count" role="status" aria-live="polite">
          {isThai
            ? `แสดง ${visibleComponents.length} จาก ${COMPONENT_CATALOG.length} รายการ`
            : `${visibleComponents.length} of ${COMPONENT_CATALOG.length} components`}
        </p>
      </header>

      {visibleComponents.length > 0 ? (
        <section
          className="component-catalog-grid"
          aria-label={isThai ? 'รายการคอมโพเนนต์' : 'Component catalog'}
        >
          {visibleComponents.map((item) => (
            <ComponentCatalogCard key={item.id} item={item} />
          ))}
        </section>
      ) : (
        <section className="components-empty" aria-labelledby="components-empty-title">
          <p className="components-kicker">{isThai ? 'ไม่พบรายการ' : 'No match'}</p>
          <h2 id="components-empty-title">
            {isThai
              ? `ไม่มีคอมโพเนนต์ที่ตรงกับ “${query.trim()}”`
              : `No component matches “${query.trim()}”.`}
          </h2>
          <button type="button" onClick={() => setQuery('')}>
            {isThai ? 'ล้างคำค้น' : 'Clear search'}
          </button>
        </section>
      )}
    </main>
  )
}

export { ComponentCatalog }
