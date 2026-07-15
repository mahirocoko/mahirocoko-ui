import {
  applyThemeToElement,
  compileTheme,
  compileThemeCss,
  compileThemeTypeScript,
  diagnoseThemeContrast,
  stringifyThemeDocument,
  type ThemeDensity,
  type ThemeDocument,
  type ThemeMode,
  type ThemeRuntimeHandle,
} from '@mahirocoko/theme'
import { DEFAULT_THEME, UI_COMPONENT_THEMES } from '@mahirocoko/ui'
import { useEffect, useMemo, useRef, useState } from 'react'
import { EvidenceHeader } from '@/components/evidence-header'
import { Button, Select, TextField } from '@/lib/foundation'
import type { Route } from './+types/theme-editor'

export const meta: Route.MetaFunction = () => [{ title: 'Theme editor · mahirocoko/ui' }]

const FONT_OPTIONS = [
  {
    value: 'system',
    label: 'System sans',
    description: 'Use the platform UI stack.',
  },
  {
    value: 'humanist',
    label: 'Humanist sans',
    description: 'A softer local-first fallback stack.',
  },
  {
    value: 'mono',
    label: 'System mono',
    description: 'Useful for dense technical tools.',
  },
] as const

const FONT_VALUES: Record<string, string> = {
  system:
    '"Geist Variable", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  humanist: 'Avenir Next, Avenir, ui-sans-serif, system-ui, sans-serif',
  mono: '"JetBrains Mono Variable", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
}

interface ColorFamilyOption {
  value: string
  label: string
  color: `#${string}`
}

const NEUTRAL_FAMILIES = [
  { value: 'gray', label: 'Gray', color: '#65676D' },
  { value: 'zinc', label: 'Zinc', color: '#5E626B' },
  { value: 'slate', label: 'Slate', color: '#64748B' },
  { value: 'neutral', label: 'Neutral', color: '#666666' },
  { value: 'stone', label: 'Stone', color: '#78716C' },
] as const satisfies readonly ColorFamilyOption[]

const PRIMARY_FAMILIES = [
  { value: 'blue', label: 'Blue', color: '#246BFD' },
  { value: 'indigo', label: 'Indigo', color: '#5B5BD6' },
  { value: 'violet', label: 'Violet', color: '#7C3AED' },
  { value: 'cyan', label: 'Cyan', color: '#0891B2' },
  { value: 'emerald', label: 'Emerald', color: '#008854' },
  { value: 'green', label: 'Green', color: '#16A34A' },
  { value: 'orange', label: 'Orange', color: '#EA580C' },
  { value: 'rose', label: 'Rose', color: '#E11D48' },
] as const satisfies readonly ColorFamilyOption[]

function fontKey(fontFamily: string): string {
  return Object.entries(FONT_VALUES).find(([, value]) => value === fontFamily)?.[0] ?? 'system'
}

function boundedNumber(value: string, fallback: number, minimum: number, maximum: number): number {
  if (value.trim() === '') return fallback
  const parsed = Number(value)
  if (!Number.isFinite(parsed)) return fallback
  return Math.min(maximum, Math.max(minimum, parsed))
}

function updateSeed<K extends keyof ThemeDocument['seed']>(
  theme: ThemeDocument,
  key: K,
  value: ThemeDocument['seed'][K],
): ThemeDocument {
  return { ...theme, seed: { ...theme.seed, [key]: value } }
}

function updateComponentOverride(
  theme: ThemeDocument,
  component: string,
  token: string,
  value: string | null,
): ThemeDocument {
  return {
    ...theme,
    overrides: {
      ...theme.overrides,
      components: {
        ...theme.overrides?.components,
        [component]: {
          ...theme.overrides?.components?.[component],
          base: {
            ...theme.overrides?.components?.[component]?.base,
            [token]: value,
          },
        },
      },
    },
  }
}

function updateSemanticOverride(
  theme: ThemeDocument,
  mode: ThemeMode,
  token: 'colorSurface',
  value: `#${string}` | null,
): ThemeDocument {
  return {
    ...theme,
    overrides: {
      ...theme.overrides,
      semantic: {
        ...theme.overrides?.semantic,
        [mode]: {
          ...theme.overrides?.semantic?.[mode],
          [token]: value,
        },
      },
    },
  }
}

function downloadText(filename: string, content: string, type: string) {
  const url = URL.createObjectURL(new Blob([content], { type }))
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = filename
  anchor.click()
  URL.revokeObjectURL(url)
}

interface ColorControlProps {
  label: string
  value: `#${string}`
  onChange: (value: `#${string}`) => void
}

interface ColorFamilyPickerProps {
  label: string
  options: readonly ColorFamilyOption[]
  value: `#${string}`
  onChange: (value: `#${string}`) => void
}

function ColorFamilyPicker({ label, options, value, onChange }: ColorFamilyPickerProps) {
  const selected = options.find((option) => option.color.toUpperCase() === value.toUpperCase())

  return (
    <div className="editor-family-picker">
      <div>
        <span>{label}</span>
        <code>
          {selected?.label ?? 'Custom'} · {value}
        </code>
      </div>
      <fieldset className="editor-family-options">
        <legend>{label}</legend>
        {options.map((option) => (
          <button
            type="button"
            aria-pressed={selected?.value === option.value}
            data-selected={selected?.value === option.value || undefined}
            key={option.value}
            onClick={() => onChange(option.color)}
          >
            <i style={{ backgroundColor: option.color }} aria-hidden="true" />
            <span>{option.label}</span>
          </button>
        ))}
      </fieldset>
    </div>
  )
}

function ColorControl({ label, value, onChange }: ColorControlProps) {
  return (
    <label className="editor-control color-control">
      <span>{label}</span>
      <input
        type="color"
        value={value}
        onChange={(event) => onChange(event.currentTarget.value.toUpperCase() as `#${string}`)}
      />
      <code>{value}</code>
    </label>
  )
}

export default function ThemeEditorRoute() {
  const [theme, setTheme] = useState<ThemeDocument>(DEFAULT_THEME)
  const [mode, setMode] = useState<ThemeMode>('light')
  const [density, setDensity] = useState<ThemeDensity>('comfortable')
  const runtimeRef = useRef<ThemeRuntimeHandle | null>(null)

  useEffect(() => {
    runtimeRef.current = applyThemeToElement(document.documentElement, theme, {
      mode,
      density,
      components: UI_COMPONENT_THEMES,
    })
    return () => {
      runtimeRef.current?.dispose()
      runtimeRef.current = null
    }
  }, [])

  useEffect(() => {
    runtimeRef.current?.update(theme, {
      mode,
      density,
      components: UI_COMPONENT_THEMES,
    })
  }, [density, mode, theme])

  const resolved = useMemo(
    () => compileTheme(theme, { mode, density, components: UI_COMPONENT_THEMES }),
    [density, mode, theme],
  )
  const diagnostics = useMemo(
    () => diagnoseThemeContrast(theme, { mode, density, components: UI_COMPONENT_THEMES }),
    [density, mode, theme],
  )
  const json = useMemo(() => stringifyThemeDocument(theme), [theme])
  const css = useMemo(() => compileThemeCss(theme, UI_COMPONENT_THEMES), [theme])
  const typescript = useMemo(() => compileThemeTypeScript(theme), [theme])
  const surfaceOverride = theme.overrides?.semantic?.[mode]?.colorSurface

  return (
    <>
      <EvidenceHeader label="Theme engine" />
      <main className="editor-page">
        <header className="proof-heading editor-heading">
          <p className="eyebrow">Minimal vertical slice · runtime + deterministic export</p>
          <h1>Edit intent, not generated CSS.</h1>
          <p>
            Start with a curated family, then use Advanced Hex when the brand needs precision.
            Global seeds derive semantic roles and component defaults without hiding contrast
            failures.
          </p>
        </header>

        <div className="editor-layout">
          <aside className="editor-controls" aria-label="Theme controls">
            <section>
              <div className="editor-section-heading">
                <span>Global</span>
                <button type="button" onClick={() => setTheme(DEFAULT_THEME)}>
                  Reset all
                </button>
              </div>
              <ColorFamilyPicker
                label="Primary family"
                options={PRIMARY_FAMILIES}
                value={theme.seed.primary}
                onChange={(value) => setTheme((current) => updateSeed(current, 'primary', value))}
              />
              <ColorFamilyPicker
                label="Neutral family"
                options={NEUTRAL_FAMILIES}
                value={theme.seed.neutral}
                onChange={(value) => setTheme((current) => updateSeed(current, 'neutral', value))}
              />
              <details className="editor-advanced-colors">
                <summary>Advanced Hex</summary>
                <div>
                  <ColorControl
                    label="Primary"
                    value={theme.seed.primary}
                    onChange={(value) =>
                      setTheme((current) => updateSeed(current, 'primary', value))
                    }
                  />
                  <ColorControl
                    label="Neutral"
                    value={theme.seed.neutral}
                    onChange={(value) =>
                      setTheme((current) => updateSeed(current, 'neutral', value))
                    }
                  />
                  <ColorControl
                    label="Danger"
                    value={theme.seed.danger}
                    onChange={(value) =>
                      setTheme((current) => updateSeed(current, 'danger', value))
                    }
                  />
                  <ColorControl
                    label="Success"
                    value={theme.seed.success}
                    onChange={(value) =>
                      setTheme((current) => updateSeed(current, 'success', value))
                    }
                  />
                  <ColorControl
                    label="Info"
                    value={theme.seed.info}
                    onChange={(value) => setTheme((current) => updateSeed(current, 'info', value))}
                  />
                  <ColorControl
                    label="Warning"
                    value={theme.seed.warning}
                    onChange={(value) =>
                      setTheme((current) => updateSeed(current, 'warning', value))
                    }
                  />
                </div>
              </details>
              <Select
                label="Font family"
                options={FONT_OPTIONS}
                value={fontKey(theme.seed.fontFamily)}
                onValueChange={(value) =>
                  setTheme((current) =>
                    updateSeed(current, 'fontFamily', FONT_VALUES[value] ?? FONT_VALUES.system),
                  )
                }
              />
              <TextField
                label="Base font size"
                type="number"
                value={String(theme.seed.fontSizeBase)}
                onValueChange={(value) =>
                  setTheme((current) =>
                    updateSeed(
                      current,
                      'fontSizeBase',
                      boundedNumber(value, current.seed.fontSizeBase, 10, 24),
                    ),
                  )
                }
                trailing="px"
              />
              <TextField
                label="Base radius"
                type="number"
                value={String(theme.seed.radiusBase)}
                onValueChange={(value) =>
                  setTheme((current) =>
                    updateSeed(
                      current,
                      'radiusBase',
                      boundedNumber(value, current.seed.radiusBase, 0, 24),
                    ),
                  )
                }
                trailing="px"
              />
              <TextField
                label="Control height"
                type="number"
                value={String(theme.seed.controlHeight)}
                onValueChange={(value) =>
                  setTheme((current) =>
                    updateSeed(
                      current,
                      'controlHeight',
                      boundedNumber(value, current.seed.controlHeight, 28, 56),
                    ),
                  )
                }
                trailing="px"
              />
            </section>

            <section>
              <div className="editor-section-heading">
                <span>Preview</span>
              </div>
              <Select
                label="Color mode"
                options={[
                  { value: 'light', label: 'Light' },
                  { value: 'dark', label: 'Dark' },
                ]}
                value={mode}
                onValueChange={(value) => setMode(value as ThemeMode)}
              />
              <Select
                label="Density"
                options={[
                  { value: 'comfortable', label: 'Comfortable' },
                  { value: 'compact', label: 'Compact' },
                ]}
                value={density}
                onValueChange={(value) => setDensity(value as ThemeDensity)}
              />
            </section>

            <section>
              <div className="editor-section-heading">
                <span>Button / Field</span>
              </div>
              <TextField
                label="Button inline padding"
                value={theme.overrides?.components?.button?.base?.paddingInline ?? ''}
                placeholder={resolved.components.button?.paddingInline}
                onValueChange={(value) =>
                  setTheme((current) =>
                    updateComponentOverride(current, 'button', 'paddingInline', value || null),
                  )
                }
              />
              <TextField
                label="Button weight"
                value={theme.overrides?.components?.button?.base?.fontWeight ?? ''}
                placeholder={resolved.components.button?.fontWeight}
                onValueChange={(value) =>
                  setTheme((current) =>
                    updateComponentOverride(current, 'button', 'fontWeight', value || null),
                  )
                }
              />
              <TextField
                label="Field label gap"
                value={theme.overrides?.components?.field?.base?.labelGap ?? ''}
                placeholder={resolved.components.field?.labelGap}
                onValueChange={(value) =>
                  setTheme((current) =>
                    updateComponentOverride(current, 'field', 'labelGap', value || null),
                  )
                }
              />
            </section>

            <section>
              <div className="editor-section-heading">
                <span>Semantic override</span>
                <button
                  type="button"
                  onClick={() =>
                    setTheme((current) =>
                      updateSemanticOverride(current, mode, 'colorSurface', null),
                    )
                  }
                >
                  Reset
                </button>
              </div>
              <ColorControl
                label={`${mode} surface`}
                value={(surfaceOverride ?? resolved.semantic.colorSurface) as `#${string}`}
                onChange={(value) =>
                  setTheme((current) =>
                    updateSemanticOverride(current, mode, 'colorSurface', value),
                  )
                }
              />
            </section>
          </aside>

          <section className="editor-preview" aria-label="Theme preview">
            <div className="preview-toolbar">
              <span>
                {mode} · {density}
              </span>
              <span>{diagnostics.filter((item) => !item.passes).length} contrast findings</span>
            </div>
            <div className="preview-surface">
              <div>
                <p className="eyebrow">Workspace Settings preview</p>
                <h2>Theme contract in context</h2>
                <p>Component defaults inherit the active semantic and density values.</p>
              </div>
              <TextField
                label="Workspace name"
                description="A representative field with support text."
                defaultValue="Mahiro Studio"
              />
              <Select label="Default language" options={LANGUAGE_OPTIONS} defaultValue="th" />
              <div className="state-grid">
                <Button color="primary" variant="solid">
                  Save changes
                </Button>
                <Button color="neutral" variant="outlined">
                  Cancel
                </Button>
                <Button color="danger" variant="solid">
                  Delete
                </Button>
              </div>
            </div>

            <div className="diagnostic-list" aria-live="polite">
              {diagnostics.map((diagnostic) => (
                <div
                  data-pass={diagnostic.passes || undefined}
                  key={`${diagnostic.source}-${diagnostic.id}`}
                >
                  <strong>{diagnostic.id}</strong>
                  <span>
                    {diagnostic.ratio?.toFixed(2) ?? 'unresolved'} / {diagnostic.minimum.toFixed(1)}
                  </span>
                </div>
              ))}
            </div>

            <div className="export-panel">
              <div className="editor-section-heading">
                <span>Canonical export</span>
              </div>
              <textarea
                className="export-code"
                aria-label="Canonical JSON theme"
                readOnly
                value={json}
              />
              <div className="state-grid">
                <Button
                  color="neutral"
                  variant="outlined"
                  onClick={() => downloadText(`${theme.id}.json`, json, 'application/json')}
                >
                  Download JSON
                </Button>
                <Button
                  color="neutral"
                  variant="outlined"
                  onClick={() => downloadText(`${theme.id}.css`, css, 'text/css')}
                >
                  Download CSS
                </Button>
                <Button
                  color="neutral"
                  variant="outlined"
                  onClick={() => downloadText(`${theme.id}.ts`, typescript, 'text/typescript')}
                >
                  Download TypeScript
                </Button>
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  )
}

const LANGUAGE_OPTIONS = [
  { value: 'th', label: 'ไทย' },
  { value: 'en', label: 'English' },
] as const
