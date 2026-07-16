import { applyThemeToElement, compileTheme, type ThemeRuntimeHandle } from '@mahirocoko/theme'
import { UI_COMPONENT_THEMES } from '@mahirocoko/ui'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router'
import { Button, Dialog, Select, TextField } from '@/lib/foundation'
import { VISUAL_CANDIDATES, type VisualCandidateConfig } from '@/lib/visual-themes'

const REGION_OPTIONS = [
  { value: 'asia-bangkok', label: 'Asia · Bangkok', description: 'UTC+7 workspace defaults.' },
  { value: 'asia-singapore', label: 'Asia · Singapore', description: 'Regional collaboration.' },
  { value: 'europe-london', label: 'Europe · London', description: 'UTC workspace defaults.' },
] as const

const LANGUAGE_OPTIONS = [
  { value: 'th', label: 'ไทย' },
  { value: 'en', label: 'English' },
] as const

interface VisualCandidatePageProps {
  candidate: VisualCandidateConfig
}

export function VisualCandidatePage({ candidate }: VisualCandidatePageProps) {
  const runtimeRef = useRef<ThemeRuntimeHandle | null>(null)
  const themeRootRef = useRef<HTMLDivElement | null>(null)
  const [workspaceName, setWorkspaceName] = useState('Mahiro Studio')
  const [region, setRegion] = useState('asia-bangkok')
  const [language, setLanguage] = useState('th')
  const resolved = useMemo(
    () =>
      compileTheme(candidate.theme, {
        mode: candidate.mode,
        density: candidate.density,
        components: UI_COMPONENT_THEMES,
      }),
    [candidate],
  )

  useEffect(() => {
    const themeRoot = themeRootRef.current
    if (!themeRoot) return
    runtimeRef.current = applyThemeToElement(themeRoot, candidate.theme, {
      mode: candidate.mode,
      density: candidate.density,
      components: UI_COMPONENT_THEMES,
    })
    return () => {
      runtimeRef.current?.dispose()
      runtimeRef.current = null
    }
  }, [candidate])

  return (
    <div
      className={`visual-candidate visual-candidate-${candidate.id}`}
      data-mahiro-theme={candidate.theme.id}
      data-mahiro-mode={candidate.mode}
      data-mahiro-density={candidate.density}
      ref={themeRootRef}
    >
      <section className="visual-topbar" aria-label="Visual candidate navigation">
        <span className="visual-context">Visual archive</span>
        <nav aria-label="Visual candidate switcher">
          {(Object.values(VISUAL_CANDIDATES) as VisualCandidateConfig[]).map((item) => (
            <Link
              aria-current={item.id === candidate.id ? 'page' : undefined}
              key={item.id}
              to={`/visual/${item.id}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <span className="visual-candidate-label">{candidate.label}</span>
      </section>

      <div className="visual-workbench">
        <aside className="visual-sidebar">
          <div className="visual-workspace-mark">MS</div>
          <div>
            <strong>Mahiro Studio</strong>
            <span>Personal workspace</span>
          </div>
          <nav aria-label="Settings sections">
            <a aria-current="page" href="#general">
              General
            </a>
            <a href="#defaults">Defaults</a>
            <a href="#appearance">Appearance</a>
            <a href="#danger">Danger zone</a>
          </nav>
          <div className="visual-sidebar-meta">
            <span>Base UI 1.6</span>
            <span>{candidate.density}</span>
          </div>
        </aside>

        <main className="visual-main">
          <header className="visual-page-heading">
            <div>
              <p>Workspace / Settings</p>
              <h1>Workspace Settings</h1>
              <span>Manage identity, defaults, appearance, and workspace lifecycle.</span>
            </div>
            <Button color="primary" variant="solid" onClick={() => undefined}>
              Save changes
            </Button>
          </header>

          <div className="visual-content-grid">
            <section className="visual-section" id="general">
              <header>
                <span>01</span>
                <div>
                  <h2>General</h2>
                  <p>Identity used in navigation, exports, and shared project context.</p>
                </div>
              </header>
              <div className="visual-section-body visual-form-grid">
                <TextField
                  label="Workspace name"
                  description="Visible to collaborators and in exported files."
                  value={workspaceName}
                  onValueChange={setWorkspaceName}
                />
                <TextField
                  label="Workspace handle"
                  description="Stable identifier for generated URLs."
                  defaultValue="mahiro-studio"
                  leading="@"
                  readOnly
                />
              </div>
            </section>

            <section className="visual-section" id="defaults">
              <header>
                <span>02</span>
                <div>
                  <h2>Defaults</h2>
                  <p>Starting values for newly created projects and documents.</p>
                </div>
              </header>
              <div className="visual-section-body visual-form-grid">
                <Select
                  label="Region"
                  description="Controls timezone and locale defaults."
                  options={REGION_OPTIONS}
                  value={region}
                  onValueChange={setRegion}
                />
                <Select
                  label="Language"
                  description="Default language for new workspace content."
                  options={LANGUAGE_OPTIONS}
                  value={language}
                  onValueChange={setLanguage}
                />
              </div>
            </section>

            <section className="visual-section visual-appearance" id="appearance">
              <header>
                <span>03</span>
                <div>
                  <h2>Appearance</h2>
                  <p>Resolved from one seed through Global, Semantic, and Component layers.</p>
                </div>
              </header>
              <div className="visual-section-body">
                <div className="visual-token-row">
                  {[
                    ['Primary', resolved.semantic.colorPrimary],
                    ['Surface', resolved.semantic.colorSurface],
                    ['Text', resolved.semantic.colorText],
                    ['Danger', resolved.semantic.colorDanger],
                  ].map(([label, color]) => (
                    <div key={label}>
                      <span style={{ background: color }} />
                      <strong>{label}</strong>
                      <code>{color}</code>
                    </div>
                  ))}
                </div>
                <div className="visual-action-row">
                  <Button color="primary" variant="solid">
                    Primary
                  </Button>
                  <Button color="neutral" variant="outlined">
                    Secondary
                  </Button>
                  <Button color="neutral" variant="text">
                    Quiet
                  </Button>
                  <Button color="danger" variant="solid">
                    Danger
                  </Button>
                </div>
              </div>
            </section>

            <section className="visual-section visual-danger" id="danger">
              <header>
                <span>04</span>
                <div>
                  <h2>Delete workspace</h2>
                  <p>Remove local projects, settings, and workspace history.</p>
                </div>
              </header>
              <div className="visual-section-body">
                <Dialog
                  trigger={
                    <Button color="danger" variant="solid">
                      Delete workspace
                    </Button>
                  }
                  title="Delete this workspace?"
                  description="This action cannot be undone."
                  body={
                    <p>Projects and local workspace history will be removed from this device.</p>
                  }
                  footer={({ close }) => (
                    <>
                      <Button color="neutral" variant="text" onClick={close}>
                        Cancel
                      </Button>
                      <Button color="danger" variant="solid" onClick={close}>
                        Delete workspace
                      </Button>
                    </>
                  )}
                />
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  )
}
