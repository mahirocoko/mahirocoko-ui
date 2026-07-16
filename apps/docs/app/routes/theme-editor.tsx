import {
  applyThemeToElement,
  type ContrastDiagnostic,
  canonicalizeThemeDocument,
  compileTheme,
  compileThemeCss,
  compileThemeTypeScript,
  deriveSemanticTokens,
  diagnoseThemeContrast,
  SEMANTIC_TOKEN_NAMES,
  type SemanticTokenName,
  type SemanticTokens,
  stringifyThemeDocument,
  type ThemeDensity,
  type ThemeDocument,
  type ThemeMode,
  type ThemeRuntimeHandle,
} from '@mahirocoko/theme'
import { UI_COMPONENT_THEMES } from '@mahirocoko/ui'
import { useEffect, useMemo, useRef, useState } from 'react'
import { EvidenceHeader } from '@/components/evidence-header'
import { APP_FONT_FAMILY, APP_THEME } from '@/lib/app-theme'
import { Button, Select, TextField } from '@/lib/foundation'
import type { Route } from './+types/theme-editor'

export const meta: Route.MetaFunction = () => [{ title: 'Theme editor · mahirocoko/ui' }]

const FONT_OPTIONS = [
  {
    value: 'mahiro-app',
    label: 'Manrope + Noto Sans Thai',
    description: 'The Docs App sans stack for English and Thai product surfaces.',
  },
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
  'mahiro-app': APP_FONT_FAMILY,
  system: 'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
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

interface SemanticColorGroup {
  id: string
  label: string
  tokens: readonly SemanticTokenName[]
}

const FOUNDATION_SEMANTIC_TOKENS = new Set<SemanticTokenName>([
  'colorBackground',
  'colorSurface',
  'colorSurfaceElevated',
  'colorSurfaceMuted',
  'colorText',
  'colorTextMuted',
  'colorTextDisabled',
  'colorBorderSubtle',
  'colorBorder',
  'colorBorderStrong',
])

function roleTokens(role: string): SemanticTokenName[] {
  return SEMANTIC_TOKEN_NAMES.filter((token) => new RegExp(`^color(?:On)?${role}`).test(token))
}

const SEMANTIC_COLOR_GROUPS: readonly SemanticColorGroup[] = [
  {
    id: 'foundation',
    label: 'Canvas, text & borders',
    tokens: SEMANTIC_TOKEN_NAMES.filter((token) => FOUNDATION_SEMANTIC_TOKENS.has(token)),
  },
  { id: 'neutral', label: 'Neutral', tokens: roleTokens('Neutral') },
  { id: 'primary', label: 'Primary', tokens: roleTokens('Primary') },
  { id: 'danger', label: 'Danger', tokens: roleTokens('Danger') },
  { id: 'success', label: 'Success', tokens: roleTokens('Success') },
  { id: 'info', label: 'Info', tokens: roleTokens('Info') },
  { id: 'warning', label: 'Warning', tokens: roleTokens('Warning') },
  { id: 'focus', label: 'Focus', tokens: ['colorFocusRing'] },
]

function semanticTokenLabel(token: SemanticTokenName): string {
  return token
    .replace(/^color/, '')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/^./, (character) => character.toUpperCase())
}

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
  token: SemanticTokenName,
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

function clearSemanticTokens(
  theme: ThemeDocument,
  mode: ThemeMode,
  tokens: readonly SemanticTokenName[],
): ThemeDocument {
  const copy = structuredClone(theme)
  for (const token of tokens) delete copy.overrides?.semantic?.[mode]?.[token]
  return canonicalizeThemeDocument(copy)
}

function replaceSemanticMode(
  theme: ThemeDocument,
  mode: ThemeMode,
  values: SemanticTokens | undefined,
): ThemeDocument {
  const copy = structuredClone(theme)
  copy.overrides = {
    ...copy.overrides,
    semantic: {
      ...copy.overrides?.semantic,
      [mode]: values,
    },
  }
  return canonicalizeThemeDocument(copy)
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
  inputLabel?: string
  source?: 'authored' | 'fallback'
}

interface ColorFamilyPickerProps {
  label: string
  options: readonly ColorFamilyOption[]
  value: `#${string}`
  onChange: (value: `#${string}`) => void
}

interface PaletteUndo {
  label: string
  theme: ThemeDocument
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

function ColorControl({ label, value, onChange, inputLabel, source }: ColorControlProps) {
  return (
    <label className="editor-control color-control">
      <span>
        {label}
        {source ? <small data-source={source}>{source}</small> : null}
      </span>
      <input
        aria-label={inputLabel}
        type="color"
        value={value}
        onChange={(event) => onChange(event.currentTarget.value.toUpperCase() as `#${string}`)}
      />
      <code>{value}</code>
    </label>
  )
}

function DiagnosticRows({ items }: { items: readonly ContrastDiagnostic[] }) {
  return items.map((diagnostic) => (
    <div data-pass={diagnostic.passes || undefined} key={`${diagnostic.source}-${diagnostic.id}`}>
      <strong>{diagnostic.id}</strong>
      <span>
        {diagnostic.ratio?.toFixed(2) ?? 'unresolved'} / {diagnostic.minimum.toFixed(1)}
      </span>
    </div>
  ))
}

export default function ThemeEditorRoute() {
  const [theme, setTheme] = useState<ThemeDocument>(APP_THEME)
  const [mode, setMode] = useState<ThemeMode>('dark')
  const [density, setDensity] = useState<ThemeDensity>('comfortable')
  const [paletteUndo, setPaletteUndo] = useState<PaletteUndo | null>(null)
  const runtimeRef = useRef<ThemeRuntimeHandle | null>(null)
  const previewRootRef = useRef<HTMLDivElement | null>(null)

  const editTheme = (update: (current: ThemeDocument) => ThemeDocument) => {
    setPaletteUndo(null)
    setTheme(update)
  }

  const applyPaletteChange = (label: string, update: (current: ThemeDocument) => ThemeDocument) => {
    setPaletteUndo({ label, theme })
    setTheme(update(theme))
  }

  useEffect(() => {
    const previewRoot = previewRootRef.current
    if (!previewRoot) return
    runtimeRef.current = applyThemeToElement(previewRoot, theme, {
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
  const failedDiagnostics = diagnostics.filter((diagnostic) => !diagnostic.passes)
  const passingDiagnostics = diagnostics.filter((diagnostic) => diagnostic.passes)
  const json = useMemo(() => stringifyThemeDocument(theme), [theme])
  const css = useMemo(() => compileThemeCss(theme, UI_COMPONENT_THEMES), [theme])
  const typescript = useMemo(() => compileThemeTypeScript(theme), [theme])
  const authoredModeColors = theme.overrides?.semantic?.[mode]
  const authoredColorCount = SEMANTIC_TOKEN_NAMES.filter(
    (token) => authoredModeColors?.[token] !== undefined,
  ).length
  const generatedModeColors = useMemo(
    () => deriveSemanticTokens(theme.seed, mode),
    [mode, theme.seed],
  )
  const replacementChangeCount = SEMANTIC_TOKEN_NAMES.filter(
    (token) => authoredModeColors?.[token] !== generatedModeColors[token],
  ).length

  return (
    <>
      <EvidenceHeader label="Theme engine" />
      <main className="editor-page">
        <header className="proof-heading editor-heading">
          <h1>Author light and dark independently.</h1>
          <p>
            Authored colors stay exact. Seeds fill only missing roles, and diagnostics report
            failures without rewriting the palette.
          </p>
        </header>

        <div className="editor-layout">
          <aside className="editor-controls" aria-label="Theme controls">
            <section className="editor-fallback-section">
              <div className="editor-section-heading">
                <span>Fallback color seeds</span>
                <button
                  type="button"
                  onClick={() => applyPaletteChange('Reset the complete theme', () => APP_THEME)}
                >
                  Reset all
                </button>
              </div>
              <details className="editor-fallback-settings">
                <summary>Seed families & hex</summary>
                <div className="editor-fallback-settings-body">
                  <p className="editor-section-note">
                    Seed changes never replace authored mode colors automatically. Apply them to a
                    mode explicitly when you want a regenerated fallback palette.
                  </p>
                  <ColorFamilyPicker
                    label="Fallback primary family"
                    options={PRIMARY_FAMILIES}
                    value={theme.seed.primary}
                    onChange={(value) =>
                      editTheme((current) => updateSeed(current, 'primary', value))
                    }
                  />
                  <ColorFamilyPicker
                    label="Fallback neutral family"
                    options={NEUTRAL_FAMILIES}
                    value={theme.seed.neutral}
                    onChange={(value) =>
                      editTheme((current) => updateSeed(current, 'neutral', value))
                    }
                  />
                  <details className="editor-advanced-colors">
                    <summary>Fallback seed hex</summary>
                    <div>
                      <ColorControl
                        label="Primary"
                        value={theme.seed.primary}
                        onChange={(value) =>
                          editTheme((current) => updateSeed(current, 'primary', value))
                        }
                      />
                      <ColorControl
                        label="Neutral"
                        value={theme.seed.neutral}
                        onChange={(value) =>
                          editTheme((current) => updateSeed(current, 'neutral', value))
                        }
                      />
                      <ColorControl
                        label="Danger"
                        value={theme.seed.danger}
                        onChange={(value) =>
                          editTheme((current) => updateSeed(current, 'danger', value))
                        }
                      />
                      <ColorControl
                        label="Success"
                        value={theme.seed.success}
                        onChange={(value) =>
                          editTheme((current) => updateSeed(current, 'success', value))
                        }
                      />
                      <ColorControl
                        label="Info"
                        value={theme.seed.info}
                        onChange={(value) =>
                          editTheme((current) => updateSeed(current, 'info', value))
                        }
                      />
                      <ColorControl
                        label="Warning"
                        value={theme.seed.warning}
                        onChange={(value) =>
                          editTheme((current) => updateSeed(current, 'warning', value))
                        }
                      />
                    </div>
                  </details>
                </div>
              </details>
            </section>

            <section>
              <div className="editor-section-heading">
                <span>Global type + geometry</span>
              </div>
              <details className="editor-fallback-settings">
                <summary>Font, size, radius & controls</summary>
                <div className="editor-fallback-settings-body">
                  <Select
                    label="Font family"
                    options={FONT_OPTIONS}
                    value={fontKey(theme.seed.fontFamily)}
                    onValueChange={(value) =>
                      editTheme((current) =>
                        updateSeed(current, 'fontFamily', FONT_VALUES[value] ?? FONT_VALUES.system),
                      )
                    }
                  />
                  <TextField
                    label="Base font size"
                    type="number"
                    value={String(theme.seed.fontSizeBase)}
                    onValueChange={(value) =>
                      editTheme((current) =>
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
                      editTheme((current) =>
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
                      editTheme((current) =>
                        updateSeed(
                          current,
                          'controlHeight',
                          boundedNumber(value, current.seed.controlHeight, 28, 56),
                        ),
                      )
                    }
                    trailing="px"
                  />
                </div>
              </details>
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

            <section className="editor-mode-palette">
              <div className="editor-section-heading">
                <span>{mode} mode palette</span>
              </div>
              <p className="editor-section-note">
                {authoredColorCount} / {SEMANTIC_TOKEN_NAMES.length} colors are authored. Missing
                values use the seed fallback; diagnostics never rewrite either source.
              </p>
              <div className="editor-palette-actions">
                <button
                  type="button"
                  disabled={authoredColorCount === 0}
                  onClick={() =>
                    applyPaletteChange(
                      `Cleared ${authoredColorCount} ${mode} overrides`,
                      (current) => replaceSemanticMode(current, mode, undefined),
                    )
                  }
                >
                  Clear {authoredColorCount} {mode} overrides
                </button>
                <button
                  type="button"
                  disabled={replacementChangeCount === 0}
                  onClick={() =>
                    applyPaletteChange(
                      `Replaced ${replacementChangeCount} ${mode} values from seeds`,
                      (current) => replaceSemanticMode(current, mode, generatedModeColors),
                    )
                  }
                >
                  Replace {replacementChangeCount} {mode} values from seeds
                </button>
              </div>
              {paletteUndo ? (
                <div className="editor-palette-undo" role="status">
                  <span>{paletteUndo.label}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setTheme(paletteUndo.theme)
                      setPaletteUndo(null)
                    }}
                  >
                    Undo
                  </button>
                </div>
              ) : null}
              <div className="editor-mode-color-groups">
                {SEMANTIC_COLOR_GROUPS.map((group) => {
                  const groupAuthoredCount = group.tokens.filter(
                    (token) => authoredModeColors?.[token] !== undefined,
                  ).length
                  return (
                    <details
                      className="editor-mode-color-group"
                      data-group={group.id}
                      key={group.id}
                    >
                      <summary>
                        <span>{group.label}</span>
                        <code>
                          {groupAuthoredCount}/{group.tokens.length}
                        </code>
                      </summary>
                      <div className="editor-mode-color-group-toolbar">
                        <span>Resolved {mode} values</span>
                        <button
                          type="button"
                          disabled={groupAuthoredCount === 0}
                          onClick={() =>
                            applyPaletteChange(
                              `Cleared ${groupAuthoredCount} ${group.label} overrides`,
                              (current) => clearSemanticTokens(current, mode, group.tokens),
                            )
                          }
                        >
                          Clear {groupAuthoredCount} {group.label} overrides
                        </button>
                      </div>
                      <div className="editor-mode-color-controls">
                        {group.tokens.map((token) => {
                          const authored = authoredModeColors?.[token]
                          return (
                            <ColorControl
                              inputLabel={`${mode} ${semanticTokenLabel(token)}`}
                              key={token}
                              label={semanticTokenLabel(token)}
                              source={authored === undefined ? 'fallback' : 'authored'}
                              value={(authored ?? resolved.semantic[token]) as `#${string}`}
                              onChange={(value) =>
                                editTheme((current) =>
                                  updateSemanticOverride(current, mode, token, value),
                                )
                              }
                            />
                          )
                        })}
                      </div>
                    </details>
                  )
                })}
              </div>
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
                  editTheme((current) =>
                    updateComponentOverride(current, 'button', 'paddingInline', value || null),
                  )
                }
              />
              <TextField
                label="Button weight"
                value={theme.overrides?.components?.button?.base?.fontWeight ?? ''}
                placeholder={resolved.components.button?.fontWeight}
                onValueChange={(value) =>
                  editTheme((current) =>
                    updateComponentOverride(current, 'button', 'fontWeight', value || null),
                  )
                }
              />
              <TextField
                label="Field label gap"
                value={theme.overrides?.components?.field?.base?.labelGap ?? ''}
                placeholder={resolved.components.field?.labelGap}
                onValueChange={(value) =>
                  editTheme((current) =>
                    updateComponentOverride(current, 'field', 'labelGap', value || null),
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
              <span>
                {authoredColorCount}/{SEMANTIC_TOKEN_NAMES.length} authored
              </span>
              <span>{failedDiagnostics.length} contrast findings</span>
            </div>
            <div className="editor-theme-preview-root" ref={previewRootRef}>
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
            </div>

            {failedDiagnostics.length > 0 ? (
              <div className="diagnostic-list" aria-live="polite">
                <DiagnosticRows items={failedDiagnostics} />
              </div>
            ) : null}
            <details className="editor-passing-diagnostics">
              <summary>{passingDiagnostics.length} checks passed</summary>
              <div className="diagnostic-list">
                <DiagnosticRows items={passingDiagnostics} />
              </div>
            </details>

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
