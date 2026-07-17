import { compileTheme } from '@mahirocoko/theme'
import { Button, Dialog, Select, TextField, UI_COMPONENT_THEMES } from '@mahirocoko/ui'
import { useState } from 'react'
import { Link } from 'react-router'
import { APP_THEME } from '@/lib/app-theme'
import { useAppI18n } from '@/lib/i18n'

const resolvedTheme = compileTheme(APP_THEME, {
  mode: 'dark',
  density: 'comfortable',
  components: UI_COMPONENT_THEMES,
})

const THEME_SOURCE = {
  primary: resolvedTheme.semantic.colorPrimary,
  neutral: resolvedTheme.semantic.colorNeutral,
  radiusBase: APP_THEME.seed.radiusBase,
  controlHeight: APP_THEME.seed.controlHeight,
}

const getFrameworkOptions = (isThai: boolean) => [
  {
    value: 'react-router',
    label: 'React Router',
    description: isThai
      ? 'Framework mode ที่มี SSR, actions และ hydration'
      : 'Framework mode with SSR, actions, and hydration.',
  },
  {
    value: 'vite',
    label: 'Vite',
    description: isThai
      ? 'Client application ที่ใช้ package surface ชุดเดียวกัน'
      : 'Client application consuming the same package surface.',
  },
  {
    value: 'tanstack-start',
    label: 'TanStack Start',
    description: isThai
      ? 'รูปแบบ consumer ในอนาคตที่ยังไม่รองรับตอนนี้'
      : 'A future consumer shape; not yet a supported integration.',
  },
]

const THEME_ROLES = [
  {
    id: 'primary',
    label: { th: 'Primary', en: 'Primary' },
    token: 'colorPrimary',
    value: resolvedTheme.semantic.colorPrimary,
  },
  {
    id: 'subtle',
    label: { th: 'Subtle', en: 'Subtle' },
    token: 'colorPrimarySubtle',
    value: resolvedTheme.semantic.colorPrimarySubtle,
  },
  {
    id: 'text',
    label: { th: 'ข้อความ', en: 'Text' },
    token: 'colorPrimaryText',
    value: resolvedTheme.semantic.colorPrimaryText,
  },
  {
    id: 'danger',
    label: { th: 'Danger', en: 'Danger' },
    token: 'colorDangerText',
    value: resolvedTheme.semantic.colorDangerText,
  },
] as const

const DIRECTORY_GROUPS = [
  {
    id: 'theme',
    label: { th: 'ธีม', en: 'Theme' },
    description: {
      th: 'ดูโมเดล การ resolve role, runtime และ deterministic export',
      en: 'Model, role resolution, runtime, and deterministic export.',
    },
    links: [
      { label: { th: 'โมเดลธีม', en: 'Theme model' }, href: '/docs/theme' },
      { label: { th: 'ทดลอง Theme engine', en: 'Theme engine proof' }, href: '/theme-editor' },
    ],
  },
  {
    id: 'components',
    label: { th: 'คอมโพเนนต์', en: 'Components' },
    description: {
      th: 'API ที่เราเป็นเจ้าของ ครอบ Base UI behavior ไว้ด้านใน',
      en: 'One owned API over internal Base UI behavior.',
    },
    links: [
      { label: { th: 'ดูทั้ง 6 ตัว', en: 'Browse all six' }, href: '/components' },
      { label: { th: 'Button', en: 'Button' }, href: '/docs/components/button' },
      { label: { th: 'Text Field', en: 'Text Field' }, href: '/docs/components/text-field' },
      { label: { th: 'Select', en: 'Select' }, href: '/docs/components/select' },
      { label: { th: 'Dialog', en: 'Dialog' }, href: '/docs/components/dialog' },
      { label: { th: 'Tabs', en: 'Tabs' }, href: '/docs/components/tabs' },
      { label: { th: 'Collapsible', en: 'Collapsible' }, href: '/docs/components/collapsible' },
    ],
  },
  {
    id: 'decisions-lab',
    label: { th: 'การตัดสินใจและงานที่เก็บไว้', en: 'Decisions & Archive' },
    description: {
      th: 'หลักฐานเรื่อง behavior, state, สี และ visual direction ที่ไม่ผ่าน',
      en: 'Behavior, visual rejection, state, and color evidence.',
    },
    links: [
      { label: { th: 'ผลการเลือก Foundation', en: 'Foundation result' }, href: '/docs/results' },
      {
        label: { th: 'Component contract', en: 'Owned component contract' },
        href: '/docs/contract',
      },
      {
        label: { th: 'Visual round ที่ไม่ผ่าน', en: 'Rejected visual round' },
        href: '/docs/visual-candidates',
      },
    ],
  },
] as const

function ThemePanel() {
  const { locale, isThai, localePath } = useAppI18n()

  return (
    <section className="system-sheet-panel system-sheet-theme" aria-labelledby="sheet-theme-title">
      <header className="system-sheet-panel-header">
        <div>
          <span>01</span>
          <h2 id="sheet-theme-title">
            {isThai ? 'Theme resolve ค่าให้ตรงกับ mode' : 'Theme resolves mode'}
          </h2>
        </div>
        <code>packages/theme</code>
      </header>

      <div className="system-sheet-theme-body">
        <pre>
          <code>
            <span>{'{'}</span>
            {'\n  '}
            <i>mode</i>: <em>'dark'</em>,{`\n  `}
            <i>source</i>: <em>'authored'</em>,{`\n  `}
            <i>primary</i>: <b>'{THEME_SOURCE.primary}'</b>,{'\n  '}
            <i>neutral</i>: <b>'{THEME_SOURCE.neutral}'</b>,{'\n  '}
            <i>radiusBase</i>: <em>{THEME_SOURCE.radiusBase}</em>,{'\n  '}
            <i>controlHeight</i>: <em>{THEME_SOURCE.controlHeight}</em>
            {'\n'}
            <span>{'}'}</span>
          </code>
        </pre>

        <dl className="system-sheet-role-list">
          {THEME_ROLES.map((role) => (
            <div key={role.token} data-role={role.id}>
              <dt>
                <i style={{ backgroundColor: role.value }} aria-hidden="true" />
                <span>{role.label[locale]}</span>
                <code>{role.token}</code>
              </dt>
              <dd>{role.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <Link className="system-sheet-panel-link" to={localePath('/docs/theme')}>
        {isThai ? 'อ่านโมเดลธีม' : 'Read the theme model'} <span aria-hidden="true">→</span>
      </Link>
    </section>
  )
}

function ComponentPanel({
  projectLabel,
  onProjectLabelChange,
  framework,
  onFrameworkChange,
  onSave,
  savedRevision,
}: {
  projectLabel: string
  onProjectLabelChange: (value: string) => void
  framework: string
  onFrameworkChange: (value: string) => void
  onSave: () => void
  savedRevision: number
}) {
  const { isThai, localePath } = useAppI18n()
  const frameworkOptions = getFrameworkOptions(isThai)
  const selectedFramework =
    frameworkOptions.find((option) => option.value === framework)?.label ?? framework

  return (
    <section
      className="system-sheet-panel system-sheet-components"
      aria-labelledby="sheet-ui-title"
    >
      <header className="system-sheet-panel-header">
        <div>
          <span>02</span>
          <h2 id="sheet-ui-title">{isThai ? 'UI ทำงานตาม contract' : 'UI behaves'}</h2>
        </div>
        <code>packages/ui</code>
      </header>

      <div className="system-sheet-component-body">
        <div className="system-sheet-component-copy">
          <p>{isThai ? 'Component behavior' : 'Component behavior'}</p>
          <span>
            {isThai
              ? 'ลองใช้ control จาก package จริงในตัวอย่างที่ app เป็นเจ้าของ'
              : 'Real package controls inside an app-owned example.'}
          </span>
        </div>

        <div className="system-sheet-form">
          <TextField
            label={isThai ? 'ชื่อ project' : 'Project label'}
            value={projectLabel}
            onValueChange={onProjectLabelChange}
            description={
              isThai
                ? 'App ที่นำไปใช้เป็นเจ้าของทั้ง value และเนื้อหานี้'
                : 'The consuming app owns this value and its content.'
            }
          />
          <Select
            label="Framework"
            options={frameworkOptions}
            value={framework}
            onValueChange={onFrameworkChange}
            description={
              isThai
                ? 'Selection behavior ยังอยู่ใน shared contract'
                : 'Selection behavior stays in the shared contract.'
            }
          />
        </div>

        <div className="system-sheet-actions">
          <Button color="primary" variant="solid" onClick={onSave}>
            {isThai ? 'บันทึกตัวอย่าง' : 'Save preview'}
          </Button>
          <Dialog
            trigger={
              <Button variant="outlined">{isThai ? 'ตรวจสอบ behavior' : 'Review behavior'}</Button>
            }
            title={isThai ? 'ตรวจสอบ component behavior' : 'Review component behavior'}
            closeLabel={isThai ? 'ปิด dialog' : 'Close dialog'}
            description={
              isThai
                ? 'Dialog contract ใช้ร่วมกัน แต่ composition ของตัวอย่างยังเป็นของ app นี้'
                : 'The Dialog contract is shared; the example composition remains app-owned.'
            }
            body={
              <dl className="system-sheet-dialog-summary">
                <div>
                  <dt>{isThai ? 'Project' : 'Project'}</dt>
                  <dd>{projectLabel || (isThai ? 'ยังไม่ได้ตั้งชื่อ' : 'Untitled project')}</dd>
                </div>
                <div>
                  <dt>Framework</dt>
                  <dd>{selectedFramework}</dd>
                </div>
              </dl>
            }
            footer={({ close }) => (
              <Button color="primary" variant="solid" onClick={close}>
                {isThai ? 'กลับไปที่ตัวอย่าง' : 'Return to example'}
              </Button>
            )}
          />
        </div>

        <p className="system-sheet-primary-note">
          <i
            className="system-sheet-primary-swatch"
            style={{ backgroundColor: resolvedTheme.semantic.colorPrimary }}
            aria-hidden="true"
          />
          {isThai ? 'Solid action ใช้' : 'Solid actions consume'} <code>colorPrimary</code>{' '}
          {isThai ? 'จาก Theme layer ที่ resolve แล้ว' : 'from the resolved Theme layer.'}
        </p>

        <p className="system-sheet-save-status" role="status">
          {savedRevision > 0
            ? isThai
              ? `บันทึกตัวอย่าง revision ${savedRevision} ไว้ในเครื่องแล้ว`
              : `Example revision ${savedRevision} saved locally.`
            : isThai
              ? 'ลองแก้ control เพื่อทดสอบ value และ overlay contract ที่เราดูแล'
              : 'Edit the controls to exercise the owned value and overlay contracts.'}
        </p>

        <section className="system-sheet-state-bench" aria-labelledby="state-bench-title">
          <header>
            <h3 id="state-bench-title">
              {isThai ? 'State contract ที่กำหนดขอบเขตไว้' : 'Bounded state contract'}
            </h3>
            <code>pending / disabled</code>
          </header>
          <div>
            <div>
              <span>{isThai ? 'สถานะ async' : 'Async feedback'}</span>
              <Button pending pendingLabel={isThai ? 'กำลังบันทึกตัวอย่าง' : 'Saving preview'}>
                {isThai ? 'บันทึกตัวอย่าง' : 'Save preview'}
              </Button>
            </div>
            <div>
              <span>{isThai ? 'Action ที่ใช้ไม่ได้' : 'Unavailable action'}</span>
              <Button disabled>{isThai ? 'ใช้ไม่ได้' : 'Unavailable'}</Button>
            </div>
          </div>
        </section>
      </div>

      <Link className="system-sheet-panel-link" to={localePath('/components')}>
        {isThai ? 'ดูเอกสารคอมโพเนนต์' : 'Browse component documentation'}{' '}
        <span aria-hidden="true">→</span>
      </Link>
    </section>
  )
}

function ExecutableSystemSheet() {
  const { isThai } = useAppI18n()
  const [projectLabel, setProjectLabel] = useState('Mahiro Studio')
  const [framework, setFramework] = useState('react-router')
  const [savedRevision, setSavedRevision] = useState(0)

  return (
    <section className="system-sheet" aria-labelledby="system-sheet-title">
      <header className="system-sheet-header">
        <div>
          <p>{isThai ? 'System sheet ที่ทดลองได้จริง' : 'Executable system sheet'}</p>
          <h2 id="system-sheet-title">
            {isThai
              ? 'Theme contract เดียว เห็นผลผ่าน UI behavior จริง'
              : 'One theme contract, visible through real UI behavior.'}
          </h2>
        </div>
        <div className="system-sheet-header-meta">
          <span>{isThai ? 'Dark palette ที่กำหนดเอง' : 'Authored dark palette'}</span>
          <span>{isThai ? 'Control ของจริง' : 'Real controls'}</span>
          <span>{isThai ? 'ไม่ใช้ mock UI ที่ generate ขึ้นมา' : 'No generated mock UI'}</span>
        </div>
      </header>

      <div className="system-sheet-grid">
        <ThemePanel />
        <ComponentPanel
          projectLabel={projectLabel}
          onProjectLabelChange={setProjectLabel}
          framework={framework}
          onFrameworkChange={setFramework}
          onSave={() => setSavedRevision((revision) => revision + 1)}
          savedRevision={savedRevision}
        />
      </div>

      <footer className="system-sheet-flow">
        <span>{isThai ? 'Mode ที่กำหนดไว้ resolve ค่า' : 'Authored mode resolves values'}</span>
        <i className="system-sheet-flow-arrow" aria-hidden="true">
          →
        </i>
        <span>{isThai ? 'UI ดูแล behavior' : 'UI owns behavior'}</span>
        <i className="system-sheet-flow-arrow" aria-hidden="true">
          →
        </i>
        <span>{isThai ? 'Docs แสดง public contract' : 'Docs expose the public contract'}</span>
      </footer>
    </section>
  )
}

function SystemDirectory() {
  const { locale, isThai, localePath } = useAppI18n()

  return (
    <section className="docs-system-directory" aria-labelledby="directory-title">
      <header>
        <div>
          <p>{isThai ? 'สารบัญระบบ' : 'System directory'}</p>
          <h2 id="directory-title">
            {isThai ? 'ไปยัง layer ที่เราดูแลได้ทันที' : 'Go straight to the owned layer.'}
          </h2>
        </div>
        <p>
          {isThai
            ? 'Package ตั้งใจเก็บ scope ให้แคบ เอกสารและหลักฐานจะบอกตรง ๆ ว่าอะไรใช้งานจริง อะไรยังเป็นของชั่วคราว และอะไรยังไม่ได้ข้อสรุป'
            : 'The package stays deliberately narrow. Documentation and recorded evidence show what is real, provisional, or still unestablished.'}
        </p>
      </header>

      <div className="docs-directory-grid">
        {DIRECTORY_GROUPS.map((group) => (
          <section key={group.id} aria-labelledby={`directory-${group.id}`}>
            <h3 id={`directory-${group.id}`}>{group.label[locale]}</h3>
            <p>{group.description[locale]}</p>
            <ul>
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link to={localePath(link.href)}>
                    {link.label[locale]} <span aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  )
}

function DocsHome() {
  const { isThai, localePath } = useAppI18n()

  return (
    <div className="docs-home">
      <main>
        <section className="docs-home-hero">
          <div className="site-rail docs-home-container">
            <h1>
              {isThai
                ? 'ดูแลส่วนที่ใช้ซ้ำให้ดี แล้วปล่อยให้แต่ละ product มีเอกลักษณ์ของตัวเอง'
                : 'Own the reusable layer. Keep every product distinct.'}
            </h1>
            <p className="docs-hero-description">
              {isThai ? (
                <>
                  <code>mahirocoko/ui</code> ทำให้ตรวจสอบการ resolve theme และ component behavior ได้
                  ส่วน composition ของ product จริงยังอยู่กับ app ที่นำไปใช้
                </>
              ) : (
                <>
                  <code>mahirocoko/ui</code> keeps theme resolution and component behavior
                  inspectable, while real product composition stays with the app that needs it.
                </>
              )}
            </p>
            <div className="docs-hero-actions">
              <Link className="docs-primary-action" to={localePath('/docs')}>
                {isThai ? 'อ่านเอกสาร' : 'Read the docs'} <span aria-hidden="true">→</span>
              </Link>
              <Link className="docs-secondary-action" to={localePath('/components')}>
                {isThai ? 'ดูคอมโพเนนต์' : 'Browse components'}
              </Link>
            </div>
          </div>
        </section>

        <div className="site-rail docs-home-container docs-home-system-wrap">
          <ExecutableSystemSheet />
          <SystemDirectory />
        </div>

        <section className="docs-home-handoff">
          <div className="site-rail docs-home-container">
            <div>
              <span>{isThai ? 'สถานะ Foundation' : 'Foundation status'}</span>
              <p>
                {isThai
                  ? 'ตอนนี้ยังเป็น prototype และยังไม่ได้กำหนดว่าจะเผยแพร่ package หรือรองรับ consumer กว้างแค่ไหน'
                  : 'Prototype status. Package publication and broad consumer coverage are not established.'}
              </p>
            </div>
            <nav aria-label={isThai ? 'ดูต่อ' : 'Continue exploring'}>
              <Link to={localePath('/docs')}>{isThai ? 'เอกสาร' : 'Documentation'} →</Link>
              <Link to={localePath('/components')}>{isThai ? 'คอมโพเนนต์' : 'Components'} →</Link>
            </nav>
          </div>
        </section>
      </main>
    </div>
  )
}

export { DocsHome }
