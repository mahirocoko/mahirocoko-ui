import {
  applyThemeToElement,
  compileTheme,
  type SemanticTokenName,
  type ThemeMode,
  type ThemeRuntimeHandle,
} from '@mahirocoko/theme'
import {
  BUTTON_COLORS,
  BUTTON_VARIANTS,
  type ButtonColor,
  type ButtonVariant,
  UI_COMPONENT_THEMES,
} from '@mahirocoko/ui'
import { type CSSProperties, useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router'
import { APP_THEME } from '@/lib/app-theme'
import { Button, Dialog, Select, TextField } from '@/lib/foundation'
import type { Route } from './+types/specimen'

export const meta: Route.MetaFunction = () => [{ title: 'Component specimen · mahirocoko/ui' }]

const FRAMEWORK_OPTIONS = [
  { value: 'react-router', label: 'React Router', description: 'Framework mode with SSR actions.' },
  {
    value: 'tanstack',
    label: 'TanStack Start',
    description: 'Full-stack React with typed routing.',
  },
  { value: 'vite', label: 'Vite', description: 'Client application with explicit boundaries.' },
] as const

const BUTTON_COLOR_LABELS: Record<ButtonColor, string> = {
  neutral: 'Neutral',
  primary: 'Primary',
  danger: 'Danger',
}

const BUTTON_VARIANT_LABELS: Record<ButtonVariant, string> = {
  solid: 'Solid',
  outlined: 'Outlined',
  filled: 'Filled',
  text: 'Text',
}

interface SemanticPaletteRole {
  id: string
  label: string
  base: SemanticTokenName
  on: SemanticTokenName
  subtle: SemanticTokenName
  onSubtle: SemanticTokenName
  border: SemanticTokenName
  text: SemanticTokenName
}

const SEMANTIC_PALETTE_ROLES = [
  {
    id: 'neutral',
    label: 'Neutral',
    base: 'colorNeutral',
    on: 'colorOnNeutral',
    subtle: 'colorNeutralSubtle',
    onSubtle: 'colorOnNeutralSubtle',
    border: 'colorNeutralBorder',
    text: 'colorNeutralText',
  },
  {
    id: 'primary',
    label: 'Primary',
    base: 'colorPrimary',
    on: 'colorOnPrimary',
    subtle: 'colorPrimarySubtle',
    onSubtle: 'colorOnPrimarySubtle',
    border: 'colorPrimaryBorder',
    text: 'colorPrimaryText',
  },
  {
    id: 'success',
    label: 'Success',
    base: 'colorSuccess',
    on: 'colorOnSuccess',
    subtle: 'colorSuccessSubtle',
    onSubtle: 'colorOnSuccessSubtle',
    border: 'colorSuccessBorder',
    text: 'colorSuccessText',
  },
  {
    id: 'info',
    label: 'Info',
    base: 'colorInfo',
    on: 'colorOnInfo',
    subtle: 'colorInfoSubtle',
    onSubtle: 'colorOnInfoSubtle',
    border: 'colorInfoBorder',
    text: 'colorInfoText',
  },
  {
    id: 'warning',
    label: 'Warning',
    base: 'colorWarning',
    on: 'colorOnWarning',
    subtle: 'colorWarningSubtle',
    onSubtle: 'colorOnWarningSubtle',
    border: 'colorWarningBorder',
    text: 'colorWarningText',
  },
  {
    id: 'danger',
    label: 'Danger',
    base: 'colorDanger',
    on: 'colorOnDanger',
    subtle: 'colorDangerSubtle',
    onSubtle: 'colorOnDangerSubtle',
    border: 'colorDangerBorder',
    text: 'colorDangerText',
  },
] as const satisfies readonly SemanticPaletteRole[]

function ArrowIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3.5 8h9m-3.25-3.25L12.5 8l-3.25 3.25"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="7" cy="7" r="3.75" stroke="currentColor" strokeWidth="1.4" />
      <path d="m10 10 2.75 2.75" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}

export default function SpecimenRoute() {
  const runtimeRef = useRef<ThemeRuntimeHandle | null>(null)
  const themeRootRef = useRef<HTMLDivElement | null>(null)
  const [mode, setMode] = useState<ThemeMode>('dark')
  const [displayName, setDisplayName] = useState('Mahiro')
  const [framework, setFramework] = useState('react-router')
  const resolvedTheme = useMemo(
    () =>
      compileTheme(APP_THEME, {
        mode,
        density: 'comfortable',
        components: UI_COMPONENT_THEMES,
      }),
    [mode],
  )

  useEffect(() => {
    const themeRoot = themeRootRef.current
    if (!themeRoot) return
    runtimeRef.current = applyThemeToElement(themeRoot, APP_THEME, {
      mode,
      density: 'comfortable',
      components: UI_COMPONENT_THEMES,
    })
    return () => {
      runtimeRef.current?.dispose()
      runtimeRef.current = null
    }
  }, [mode])

  return (
    <div
      className="specimen-page"
      data-mahiro-theme={APP_THEME.id}
      data-mahiro-mode={mode}
      data-mahiro-density="comfortable"
      ref={themeRootRef}
    >
      <section className="specimen-topbar" aria-label="Component specimen navigation">
        <span className="specimen-context">Components / specimen</span>
        <nav aria-label="Specimen sections">
          <a href="#type">Type</a>
          <a href="#color">Color</a>
          <a href="#button">Button</a>
          <a href="#field">Field</a>
          <a href="#select">Select</a>
          <a href="#dialog">Dialog</a>
        </nav>
        <Button
          color="neutral"
          variant="outlined"
          size="sm"
          onClick={() => setMode((current) => (current === 'light' ? 'dark' : 'light'))}
        >
          {mode === 'light' ? 'Dark preview' : 'Light preview'}
        </Button>
      </section>

      <main className="specimen-main">
        <header className="specimen-intro">
          <p className="specimen-kicker">Component reference · Base UI 1.6.0</p>
          <h1>Component quality specimen.</h1>
          <p>
            Acceptance surface for typography, responsive geometry, interaction states, and owned
            component anatomy. Whole-surface visual work remains blocked until this gate passes.
          </p>
          <div className="specimen-receipt">
            <span>Manrope Variable</span>
            <span>Noto Sans Thai Variable</span>
            <span>JetBrains Mono Variable</span>
            <span>44px touch · 38px default desktop</span>
            <span>Ant + Intent UI + RENSEISpace color evidence</span>
          </div>
        </header>

        <section className="specimen-section specimen-type" id="type">
          <header className="specimen-section-heading">
            <span>01</span>
            <div>
              <h2>Typography</h2>
              <p>A compact interface scale and a separate readable prose rhythm.</p>
            </div>
          </header>
          <div className="specimen-type-grid">
            <div className="specimen-display-row">
              <code>Display · 44/46 desktop · 40/42 narrow</code>
              <p>Design the boundary, not the demo.</p>
            </div>
            <div>
              <code>Heading · 24/32</code>
              <h3>Components carry meaning before decoration.</h3>
            </div>
            <div>
              <code>Body · 16/28</code>
              <p className="specimen-prose">
                Theme inheritance should remain legible in code, in documentation, and in the
                product. Rhythm is authored rather than inherited from browser defaults.
              </p>
            </div>
            <div className="specimen-thai-row">
              <code>Thai fallback · Noto Sans Thai Variable</code>
              <p lang="th">ระบบที่ดีควรอ่านง่ายทั้งภาษาไทยและภาษาอังกฤษ</p>
            </div>
            <div className="specimen-meta-row">
              <code>UI · 14/20</code>
              <span>Labels, support text, metadata, and compact technical evidence.</span>
            </div>
          </div>
        </section>

        <section className="specimen-section" id="color">
          <header className="specimen-section-heading">
            <span>02</span>
            <div>
              <h2>Color</h2>
              <p>Solid, subtle, border, and text roles resolve independently in each mode.</p>
            </div>
          </header>
          <div className="specimen-palette-grid">
            {SEMANTIC_PALETTE_ROLES.map((role) => {
              const style = {
                '--specimen-palette-base': resolvedTheme.semantic[role.base],
                '--specimen-palette-on': resolvedTheme.semantic[role.on],
                '--specimen-palette-subtle': resolvedTheme.semantic[role.subtle],
                '--specimen-palette-on-subtle': resolvedTheme.semantic[role.onSubtle],
                '--specimen-palette-border': resolvedTheme.semantic[role.border],
                '--specimen-palette-text': resolvedTheme.semantic[role.text],
              } as CSSProperties

              return (
                <article className="specimen-palette-card" style={style} key={role.id}>
                  <header>
                    <strong>{role.label}</strong>
                    <code>{resolvedTheme.semantic[role.base]}</code>
                  </header>
                  <div className="specimen-palette-solid">
                    <span>Solid</span>
                    <code>on {resolvedTheme.semantic[role.on]}</code>
                  </div>
                  <div className="specimen-palette-subtle">
                    <span>Subtle</span>
                    <code>{resolvedTheme.semantic[role.subtle]}</code>
                  </div>
                  <div className="specimen-palette-border">
                    <span>Border</span>
                    <i aria-hidden="true" />
                    <code>{resolvedTheme.semantic[role.border]}</code>
                  </div>
                  <footer>
                    <span>Text</span>
                    <code>{resolvedTheme.semantic[role.text]}</code>
                  </footer>
                </article>
              )
            })}
          </div>
        </section>

        <section className="specimen-section" id="button">
          <header className="specimen-section-heading">
            <span>03</span>
            <div>
              <h2>Button</h2>
              <p>Semantic color, independent emphasis, icon rhythm, pending focus, and sizing.</p>
            </div>
          </header>
          <div className="specimen-preview specimen-matrix-preview">
            <div className="specimen-preview-label">
              <span>Color × variant</span>
              <code>meaning × emphasis</code>
            </div>
            <div className="specimen-button-matrix">
              <div className="specimen-button-matrix-header">
                <span aria-hidden="true" />
                {BUTTON_VARIANTS.map((variant) => (
                  <code key={variant}>{BUTTON_VARIANT_LABELS[variant]}</code>
                ))}
              </div>
              {BUTTON_COLORS.map((color) => (
                <div className="specimen-button-matrix-row" key={color}>
                  <code>{BUTTON_COLOR_LABELS[color]}</code>
                  {BUTTON_VARIANTS.map((variant) => (
                    <Button color={color} variant={variant} key={variant}>
                      {BUTTON_VARIANT_LABELS[variant]}
                    </Button>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div className="specimen-preview specimen-preview-split">
            <div>
              <div className="specimen-preview-label">
                <span>Size</span>
                <code>sm / md / lg</code>
              </div>
              <div className="specimen-control-row">
                <Button color="primary" variant="solid" size="sm">
                  Small
                </Button>
                <Button color="primary" variant="solid" size="md">
                  Medium
                </Button>
                <Button color="primary" variant="solid" size="lg" trailing={<ArrowIcon />}>
                  Continue
                </Button>
              </div>
            </div>
            <div>
              <div className="specimen-preview-label">
                <span>Async and unavailable</span>
                <code>focus-preserving</code>
              </div>
              <div className="specimen-control-row">
                <Button color="primary" variant="solid" pending pendingLabel="Saving changes">
                  Save changes
                </Button>
                <Button color="neutral" variant="outlined" disabled>
                  Disabled
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="specimen-section" id="field">
          <header className="specimen-section-heading">
            <span>04</span>
            <div>
              <h2>TextField</h2>
              <p>One control frame for help, slots, invalid, read-only, and disabled states.</p>
            </div>
          </header>
          <div className="specimen-form-grid">
            <TextField
              label="Display name"
              description="Used in project activity and exports."
              value={displayName}
              onValueChange={setDisplayName}
              required
            />
            <TextField
              label="Search projects"
              description="Prefix and placeholder share the same control geometry."
              placeholder="Search by name"
              leading={<SearchIcon />}
            />
            <TextField
              label="Workspace handle"
              defaultValue="mahiro-studio"
              errorMessage="That handle is already reserved."
              invalid
              leading="@"
            />
            <TextField
              label="Account ID"
              description="Read-only values remain focusable and selectable."
              defaultValue="ws_01JMAHIRO"
              readOnly
              trailing="Read only"
            />
            <TextField
              label="Managed field"
              description="Unavailable through the current workspace policy."
              defaultValue="Policy controlled"
              disabled
            />
          </div>
        </section>

        <section className="specimen-section" id="select">
          <header className="specimen-section-heading">
            <span>05</span>
            <div>
              <h2>Select</h2>
              <p>Input-aligned trigger, descriptive options, stable checks, and viewport bounds.</p>
            </div>
          </header>
          <div className="specimen-form-grid">
            <Select
              label="Framework"
              description="Used when generating a new project recipe."
              options={FRAMEWORK_OPTIONS}
              value={framework}
              onValueChange={setFramework}
            />
            <Select
              label="Validation state"
              options={FRAMEWORK_OPTIONS}
              placeholder="Choose a framework"
              errorMessage="Select one framework to continue."
              invalid
            />
            <Select
              label="Inherited framework"
              description="Submitted with the form, but not editable here."
              options={FRAMEWORK_OPTIONS}
              defaultValue="react-router"
              readOnly
            />
            <Select
              label="Unavailable framework"
              options={FRAMEWORK_OPTIONS}
              defaultValue="vite"
              disabled
            />
          </div>
        </section>

        <section className="specimen-section" id="dialog">
          <header className="specimen-section-heading">
            <span>06</span>
            <div>
              <h2>Dialog</h2>
              <p>Named structure, bounded body, responsive actions, focus return, and policy.</p>
            </div>
          </header>
          <div className="specimen-preview specimen-dialog-preview">
            <div>
              <strong>Default dialog</strong>
              <p>Dismissible confirmation with a visible close affordance.</p>
            </div>
            <Dialog
              trigger={
                <Button color="neutral" variant="outlined">
                  Open dialog
                </Button>
              }
              title="Create a component recipe"
              description="Recipes remain app-owned until reuse pressure is proven."
              body={
                <TextField
                  label="Recipe name"
                  description="Use a concrete owner-local name."
                  defaultValue="workspace-settings"
                />
              }
              footer={({ close }) => (
                <>
                  <Button color="neutral" variant="text" onClick={close}>
                    Cancel
                  </Button>
                  <Button color="primary" variant="solid" onClick={close}>
                    Create recipe
                  </Button>
                </>
              )}
            />
          </div>
          <div className="specimen-preview specimen-dialog-preview">
            <div>
              <strong>Bounded long body</strong>
              <p>Only body content scrolls while naming and responsive actions remain stable.</p>
            </div>
            <Dialog
              trigger={
                <Button color="neutral" variant="outlined">
                  Open long dialog
                </Button>
              }
              title="Review generated theme tokens"
              description="Inspect the resolved output before applying it to the document root."
              body={
                <div className="specimen-dialog-long-body">
                  {Array.from({ length: 8 }, (_, index) => (
                    <section key={index}>
                      <strong>Semantic group {String(index + 1).padStart(2, '0')}</strong>
                      <p>
                        Background, foreground, border, focus, and interaction roles remain
                        inspectable without exposing foundation-specific state names.
                      </p>
                    </section>
                  ))}
                </div>
              }
              footer={({ close }) => (
                <>
                  <Button color="neutral" variant="text" onClick={close}>
                    Cancel
                  </Button>
                  <Button color="primary" variant="solid" onClick={close}>
                    Apply tokens
                  </Button>
                </>
              )}
            />
          </div>
          <div className="specimen-preview specimen-dialog-preview">
            <div>
              <strong>Explicit-action dialog</strong>
              <p>Escape and outside press are disabled when the action requires a decision.</p>
            </div>
            <Dialog
              trigger={
                <Button color="danger" variant="solid">
                  Review deletion
                </Button>
              }
              title="Delete this workspace?"
              description="This action cannot be undone."
              body={<p>Local projects, settings, and workspace history will be removed.</p>}
              dismissible={false}
              footer={({ close }) => (
                <>
                  <Button color="neutral" variant="outlined" onClick={close}>
                    Keep workspace
                  </Button>
                  <Button color="danger" variant="solid" onClick={close}>
                    Delete workspace
                  </Button>
                </>
              )}
            />
          </div>
        </section>

        <footer className="specimen-footer">
          <span>Reference quality studied; trade dress not copied.</span>
          <Link to="/docs/visual-candidates">Read the gate</Link>
        </footer>
      </main>
    </div>
  )
}
