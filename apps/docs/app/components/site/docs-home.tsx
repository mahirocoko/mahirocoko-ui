import { compileTheme } from '@mahirocoko/theme'
import { Button, Dialog, Select, TextField, UI_COMPONENT_THEMES } from '@mahirocoko/ui'
import { useState } from 'react'
import { Link } from 'react-router'
import { APP_THEME } from '@/lib/app-theme'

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

const FRAMEWORK_OPTIONS = [
  {
    value: 'react-router',
    label: 'React Router',
    description: 'Framework mode with SSR, actions, and hydration.',
  },
  {
    value: 'vite',
    label: 'Vite',
    description: 'Client application consuming the same package surface.',
  },
  {
    value: 'tanstack-start',
    label: 'TanStack Start',
    description: 'A future consumer shape; not yet a supported recipe.',
  },
]

const THEME_ROLES = [
  {
    id: 'primary',
    label: 'Primary',
    token: 'colorPrimary',
    value: resolvedTheme.semantic.colorPrimary,
  },
  {
    id: 'subtle',
    label: 'Subtle',
    token: 'colorPrimarySubtle',
    value: resolvedTheme.semantic.colorPrimarySubtle,
  },
  {
    id: 'text',
    label: 'Text',
    token: 'colorPrimaryText',
    value: resolvedTheme.semantic.colorPrimaryText,
  },
  {
    id: 'danger',
    label: 'Danger',
    token: 'colorDangerText',
    value: resolvedTheme.semantic.colorDangerText,
  },
] as const

const DIRECTORY_GROUPS = [
  {
    id: 'theme',
    label: 'Theme',
    description: 'Model, role resolution, runtime, and deterministic export.',
    links: [
      { label: 'Theme model', href: '/docs/theme' },
      { label: 'Theme engine proof', href: '/theme-editor' },
    ],
  },
  {
    id: 'components',
    label: 'Components',
    description: 'One owned API over private Base UI behavior.',
    links: [
      { label: 'Button', href: '/specimen#button' },
      { label: 'TextField', href: '/specimen#textfield' },
      { label: 'Select', href: '/specimen#select' },
      { label: 'Dialog', href: '/specimen#dialog' },
    ],
  },
  {
    id: 'recipes',
    label: 'Recipes',
    description: 'Product composition stays local until reuse is real.',
    links: [{ label: 'Workspace Settings', href: '/workspace/settings' }],
  },
  {
    id: 'decisions-lab',
    label: 'Decisions & Lab',
    description: 'Behavior, visual rejection, state, and color evidence.',
    links: [
      { label: 'Foundation result', href: '/docs/results' },
      { label: 'Interaction contract', href: '/contract-lab' },
      { label: 'Rejected visual round', href: '/docs/visual-candidates' },
    ],
  },
] as const

function ThemePanel() {
  return (
    <section className="system-sheet-panel system-sheet-theme" aria-labelledby="sheet-theme-title">
      <header className="system-sheet-panel-header">
        <div>
          <span>01</span>
          <h2 id="sheet-theme-title">Theme resolves mode</h2>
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
                <span>{role.label}</span>
                <code>{role.token}</code>
              </dt>
              <dd>{role.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <Link className="system-sheet-panel-link" to="/docs/theme">
        Read the theme model <span aria-hidden="true">→</span>
      </Link>
    </section>
  )
}

function ComponentPanel({
  workspaceName,
  onWorkspaceNameChange,
  framework,
  onFrameworkChange,
  onSave,
}: {
  workspaceName: string
  onWorkspaceNameChange: (value: string) => void
  framework: string
  onFrameworkChange: (value: string) => void
  onSave: () => void
}) {
  const selectedFramework =
    FRAMEWORK_OPTIONS.find((option) => option.value === framework)?.label ?? framework

  return (
    <section
      className="system-sheet-panel system-sheet-components"
      aria-labelledby="sheet-ui-title"
    >
      <header className="system-sheet-panel-header">
        <div>
          <span>02</span>
          <h2 id="sheet-ui-title">UI behaves</h2>
        </div>
        <code>packages/ui</code>
      </header>

      <div className="system-sheet-component-body">
        <div className="system-sheet-component-copy">
          <p>Workspace configuration</p>
          <span>Real package controls inside an app-owned composition.</span>
        </div>

        <div className="system-sheet-form">
          <TextField
            label="Workspace name"
            value={workspaceName}
            onValueChange={onWorkspaceNameChange}
            description="The recipe owns this field and its content."
          />
          <Select
            label="Framework"
            options={FRAMEWORK_OPTIONS}
            value={framework}
            onValueChange={onFrameworkChange}
            description="Selection behavior stays in the shared contract."
          />
        </div>

        <div className="system-sheet-actions">
          <Button color="primary" variant="solid" onClick={onSave}>
            Save preview
          </Button>
          <Dialog
            trigger={<Button variant="outlined">Review recipe</Button>}
            title="Review this app-owned recipe"
            description="The Dialog behavior is shared; the composition and content remain local."
            body={
              <dl className="system-sheet-dialog-summary">
                <div>
                  <dt>Workspace</dt>
                  <dd>{workspaceName || 'Untitled workspace'}</dd>
                </div>
                <div>
                  <dt>Framework</dt>
                  <dd>{selectedFramework}</dd>
                </div>
              </dl>
            }
            footer={({ close }) => (
              <Button color="primary" variant="solid" onClick={close}>
                Return to the sheet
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
          Solid actions consume <code>colorPrimary</code> from the resolved Theme layer.
        </p>

        <section className="system-sheet-state-bench" aria-labelledby="state-bench-title">
          <header>
            <h3 id="state-bench-title">Bounded state contract</h3>
            <code>pending / disabled</code>
          </header>
          <div>
            <div>
              <span>Async feedback</span>
              <Button pending pendingLabel="Saving preview">
                Save preview
              </Button>
            </div>
            <div>
              <span>Unavailable action</span>
              <Button disabled>Unavailable</Button>
            </div>
          </div>
        </section>
      </div>

      <Link className="system-sheet-panel-link" to="/specimen">
        Inspect every component state <span aria-hidden="true">→</span>
      </Link>
    </section>
  )
}

function RecipePanel({
  workspaceName,
  framework,
  savedRevision,
}: {
  workspaceName: string
  framework: string
  savedRevision: number
}) {
  const selectedFramework =
    FRAMEWORK_OPTIONS.find((option) => option.value === framework)?.label ?? framework

  return (
    <section
      className="system-sheet-panel system-sheet-recipe"
      aria-labelledby="sheet-recipe-title"
    >
      <header className="system-sheet-panel-header">
        <div>
          <span>03</span>
          <h2 id="sheet-recipe-title">Recipe stays local</h2>
        </div>
        <code>recipes/workspace-settings</code>
      </header>

      <div className="system-sheet-recipe-body">
        <div className="system-sheet-recipe-title">
          <span>Workspace settings</span>
          <strong>{workspaceName || 'Untitled workspace'}</strong>
        </div>

        <dl>
          <div>
            <dt>Framework</dt>
            <dd>{selectedFramework}</dd>
          </div>
          <div>
            <dt>Primary role</dt>
            <dd>
              <i
                style={{ backgroundColor: resolvedTheme.semantic.colorPrimary }}
                aria-hidden="true"
              />
              {resolvedTheme.semantic.colorPrimary}
            </dd>
          </div>
          <div>
            <dt>Ownership</dt>
            <dd>App source</dd>
          </div>
        </dl>

        <p className="system-sheet-save-status" role="status">
          {savedRevision > 0
            ? `Preview revision ${savedRevision} saved locally.`
            : 'Edit the shared controls; this summary updates without moving composition into the package.'}
        </p>
      </div>

      <Link className="system-sheet-panel-link" to="/workspace/settings">
        Open the real route proof <span aria-hidden="true">→</span>
      </Link>
    </section>
  )
}

function ExecutableSystemSheet() {
  const [workspaceName, setWorkspaceName] = useState('Mahiro Studio')
  const [framework, setFramework] = useState('react-router')
  const [savedRevision, setSavedRevision] = useState(0)

  return (
    <section className="system-sheet" aria-labelledby="system-sheet-title">
      <header className="system-sheet-header">
        <div>
          <p>Executable system sheet</p>
          <h2 id="system-sheet-title">
            One system contract, visible across three ownership layers.
          </h2>
        </div>
        <div className="system-sheet-header-meta">
          <span>Authored dark palette</span>
          <span>Real controls</span>
          <span>No generated mock UI</span>
        </div>
      </header>

      <div className="system-sheet-grid">
        <ThemePanel />
        <ComponentPanel
          workspaceName={workspaceName}
          onWorkspaceNameChange={setWorkspaceName}
          framework={framework}
          onFrameworkChange={setFramework}
          onSave={() => setSavedRevision((revision) => revision + 1)}
        />
        <RecipePanel
          workspaceName={workspaceName}
          framework={framework}
          savedRevision={savedRevision}
        />
      </div>

      <footer className="system-sheet-flow">
        <span>Authored mode resolves values</span>
        <i className="system-sheet-flow-arrow" aria-hidden="true">
          →
        </i>
        <span>UI owns behavior</span>
        <i className="system-sheet-flow-arrow" aria-hidden="true">
          →
        </i>
        <span>Recipe owns product composition</span>
      </footer>
    </section>
  )
}

function SystemDirectory() {
  return (
    <section className="docs-system-directory" aria-labelledby="directory-title">
      <header>
        <div>
          <p>System directory</p>
          <h2 id="directory-title">Go straight to the owned layer.</h2>
        </div>
        <p>
          The package stays deliberately narrow. Documentation and Lab evidence show what is real,
          provisional, or still unestablished.
        </p>
      </header>

      <div className="docs-directory-grid">
        {DIRECTORY_GROUPS.map((group) => (
          <section key={group.id} aria-labelledby={`directory-${group.id}`}>
            <h3 id={`directory-${group.id}`}>{group.label}</h3>
            <p>{group.description}</p>
            <ul>
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link to={link.href}>
                    {link.label} <span aria-hidden="true">→</span>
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
  return (
    <div className="docs-home">
      <main>
        <section className="docs-home-hero">
          <div className="docs-home-container">
            <h1>Own the reusable layer. Keep every product distinct.</h1>
            <p className="docs-hero-description">
              <code>mahirocoko/ui</code> keeps theme resolution and component behavior inspectable,
              while real product composition stays with the app that needs it.
            </p>
            <div className="docs-hero-actions">
              <Link className="docs-primary-action" to="/docs">
                Read the docs <span aria-hidden="true">→</span>
              </Link>
              <Link className="docs-secondary-action" to="/specimen">
                Inspect components
              </Link>
            </div>
          </div>
        </section>

        <div className="docs-home-container docs-home-system-wrap">
          <ExecutableSystemSheet />
          <SystemDirectory />
        </div>

        <section className="docs-home-handoff">
          <div className="docs-home-container">
            <div>
              <span>Foundation status</span>
              <p>
                Private prototype. Package publication and broad recipe coverage are not
                established.
              </p>
            </div>
            <nav aria-label="Continue exploring">
              <Link to="/docs">Documentation →</Link>
              <Link to="/specimen">Lab evidence →</Link>
            </nav>
          </div>
        </section>
      </main>
    </div>
  )
}

export { DocsHome }
