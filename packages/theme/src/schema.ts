export const THEME_SCHEMA_VERSION = 1 as const
export const THEME_MODES = ['light', 'dark'] as const
export const THEME_DENSITIES = ['comfortable', 'compact'] as const
export const SEMANTIC_TOKEN_NAMES = [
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
  'colorNeutral',
  'colorNeutralHover',
  'colorNeutralActive',
  'colorOnNeutral',
  'colorNeutralSubtle',
  'colorNeutralSubtleHover',
  'colorNeutralSubtleActive',
  'colorOnNeutralSubtle',
  'colorNeutralBorder',
  'colorNeutralText',
  'colorPrimary',
  'colorPrimaryHover',
  'colorPrimaryActive',
  'colorOnPrimary',
  'colorPrimarySubtle',
  'colorPrimarySubtleHover',
  'colorPrimarySubtleActive',
  'colorOnPrimarySubtle',
  'colorPrimaryBorder',
  'colorPrimaryText',
  'colorDanger',
  'colorDangerHover',
  'colorDangerActive',
  'colorOnDanger',
  'colorDangerSubtle',
  'colorDangerSubtleHover',
  'colorDangerSubtleActive',
  'colorOnDangerSubtle',
  'colorDangerBorder',
  'colorDangerText',
  'colorSuccess',
  'colorSuccessHover',
  'colorSuccessActive',
  'colorOnSuccess',
  'colorSuccessSubtle',
  'colorSuccessSubtleHover',
  'colorSuccessSubtleActive',
  'colorOnSuccessSubtle',
  'colorSuccessBorder',
  'colorSuccessText',
  'colorInfo',
  'colorInfoHover',
  'colorInfoActive',
  'colorOnInfo',
  'colorInfoSubtle',
  'colorInfoSubtleHover',
  'colorInfoSubtleActive',
  'colorOnInfoSubtle',
  'colorInfoBorder',
  'colorInfoText',
  'colorWarning',
  'colorWarningHover',
  'colorWarningActive',
  'colorOnWarning',
  'colorWarningSubtle',
  'colorWarningSubtleHover',
  'colorWarningSubtleActive',
  'colorOnWarningSubtle',
  'colorWarningBorder',
  'colorWarningText',
  'colorFocusRing',
] as const

export type ThemeMode = (typeof THEME_MODES)[number]
export type ThemeDensity = (typeof THEME_DENSITIES)[number]
export type SemanticTokenName = (typeof SEMANTIC_TOKEN_NAMES)[number]
export type OpaqueHexColor = `#${string}`
export type OverrideValue = string | null

export interface ThemeSeed {
  primary: OpaqueHexColor
  neutral: OpaqueHexColor
  danger: OpaqueHexColor
  success: OpaqueHexColor
  info: OpaqueHexColor
  warning: OpaqueHexColor
  fontFamily: string
  fontFamilyMono: string
  fontSizeBase: number
  radiusBase: number
  controlHeight: number
}

export type SemanticTokens = Record<SemanticTokenName, OpaqueHexColor>
export type SemanticModeOverrides = Partial<Record<SemanticTokenName, OpaqueHexColor | null>>

export interface ComponentOverrides {
  base?: Record<string, OverrideValue>
  mode?: Partial<Record<ThemeMode, Record<string, OverrideValue>>>
  density?: Partial<Record<ThemeDensity, Record<string, OverrideValue>>>
}

export interface ThemeOverrides {
  semantic?: Partial<Record<ThemeMode, SemanticModeOverrides>>
  components?: Record<string, ComponentOverrides>
}

export interface ThemeDocument {
  schemaVersion: typeof THEME_SCHEMA_VERSION
  id: string
  seed: ThemeSeed
  overrides?: ThemeOverrides
}

export class ThemeParseError extends Error {
  readonly path: string

  constructor(path: string, message: string) {
    super(`${path}: ${message}`)
    this.name = 'ThemeParseError'
    this.path = path
  }
}

const HEX_COLOR_PATTERN = /^#[0-9A-F]{6}$/i
const SEMANTIC_TOKEN_SET = new Set<string>(SEMANTIC_TOKEN_NAMES)
const MODE_SET = new Set<string>(THEME_MODES)
const DENSITY_SET = new Set<string>(THEME_DENSITIES)

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function expectRecord(value: unknown, path: string): Record<string, unknown> {
  if (!isRecord(value)) {
    throw new ThemeParseError(path, 'expected an object')
  }
  return value
}

function rejectUnknownKeys(
  value: Record<string, unknown>,
  allowed: ReadonlySet<string>,
  path: string,
) {
  for (const key of Object.keys(value)) {
    if (!allowed.has(key)) {
      throw new ThemeParseError(`${path}.${key}`, 'unknown property')
    }
  }
}

function expectString(value: unknown, path: string): string {
  if (typeof value !== 'string' || value.length === 0) {
    throw new ThemeParseError(path, 'expected a non-empty string')
  }
  return value
}

function expectNumber(value: unknown, path: string, minimum: number): number {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < minimum) {
    throw new ThemeParseError(path, `expected a finite number greater than or equal to ${minimum}`)
  }
  return value
}

function expectColor(value: unknown, path: string): OpaqueHexColor {
  if (typeof value !== 'string' || !HEX_COLOR_PATTERN.test(value)) {
    throw new ThemeParseError(path, 'expected an opaque uppercase #RRGGBB color')
  }
  return value.toUpperCase() as OpaqueHexColor
}

function parseTokenOverrides(
  value: unknown,
  path: string,
  validateValue: (value: unknown, path: string) => string,
): Record<string, OverrideValue> {
  const input = expectRecord(value, path)
  const result: Record<string, OverrideValue> = {}
  for (const key of Object.keys(input).sort()) {
    const item = input[key]
    result[key] = item === null ? null : validateValue(item, `${path}.${key}`)
  }
  return result
}

function parseSemanticOverrides(value: unknown, path: string): ThemeOverrides['semantic'] {
  const input = expectRecord(value, path)
  rejectUnknownKeys(input, MODE_SET, path)
  const result: NonNullable<ThemeOverrides['semantic']> = {}
  for (const mode of THEME_MODES) {
    if (input[mode] === undefined) continue
    const modeInput = expectRecord(input[mode], `${path}.${mode}`)
    rejectUnknownKeys(modeInput, SEMANTIC_TOKEN_SET, `${path}.${mode}`)
    result[mode] = parseTokenOverrides(
      modeInput,
      `${path}.${mode}`,
      expectColor,
    ) as SemanticModeOverrides
  }
  return result
}

function parseComponentOverrides(value: unknown, path: string): Record<string, ComponentOverrides> {
  const input = expectRecord(value, path)
  const result: Record<string, ComponentOverrides> = {}
  for (const componentId of Object.keys(input).sort()) {
    const componentPath = `${path}.${componentId}`
    const componentInput = expectRecord(input[componentId], componentPath)
    rejectUnknownKeys(componentInput, new Set(['base', 'mode', 'density']), componentPath)
    const component: ComponentOverrides = {}
    if (componentInput.base !== undefined) {
      component.base = parseTokenOverrides(
        componentInput.base,
        `${componentPath}.base`,
        expectString,
      )
    }
    if (componentInput.mode !== undefined) {
      const modes = expectRecord(componentInput.mode, `${componentPath}.mode`)
      rejectUnknownKeys(modes, MODE_SET, `${componentPath}.mode`)
      const modeOverrides: NonNullable<ComponentOverrides['mode']> = {}
      for (const mode of THEME_MODES) {
        if (modes[mode] !== undefined) {
          modeOverrides[mode] = parseTokenOverrides(
            modes[mode],
            `${componentPath}.mode.${mode}`,
            expectString,
          )
        }
      }
      component.mode = modeOverrides
    }
    if (componentInput.density !== undefined) {
      const densities = expectRecord(componentInput.density, `${componentPath}.density`)
      rejectUnknownKeys(densities, DENSITY_SET, `${componentPath}.density`)
      const densityOverrides: NonNullable<ComponentOverrides['density']> = {}
      for (const density of THEME_DENSITIES) {
        if (densities[density] !== undefined) {
          densityOverrides[density] = parseTokenOverrides(
            densities[density],
            `${componentPath}.density.${density}`,
            expectString,
          )
        }
      }
      component.density = densityOverrides
    }
    result[componentId] = component
  }
  return result
}

export function parseThemeDocument(value: unknown): ThemeDocument {
  const input = expectRecord(value, '$')
  rejectUnknownKeys(input, new Set(['schemaVersion', 'id', 'seed', 'overrides']), '$')
  if (input.schemaVersion !== THEME_SCHEMA_VERSION) {
    throw new ThemeParseError('$.schemaVersion', `expected ${THEME_SCHEMA_VERSION}`)
  }

  const seedInput = expectRecord(input.seed, '$.seed')
  rejectUnknownKeys(
    seedInput,
    new Set([
      'primary',
      'neutral',
      'danger',
      'success',
      'info',
      'warning',
      'fontFamily',
      'fontFamilyMono',
      'fontSizeBase',
      'radiusBase',
      'controlHeight',
    ]),
    '$.seed',
  )

  const document: ThemeDocument = {
    schemaVersion: THEME_SCHEMA_VERSION,
    id: expectString(input.id, '$.id'),
    seed: {
      primary: expectColor(seedInput.primary, '$.seed.primary'),
      neutral: expectColor(seedInput.neutral, '$.seed.neutral'),
      danger: expectColor(seedInput.danger, '$.seed.danger'),
      success: expectColor(seedInput.success, '$.seed.success'),
      info: expectColor(seedInput.info, '$.seed.info'),
      warning: expectColor(seedInput.warning, '$.seed.warning'),
      fontFamily: expectString(seedInput.fontFamily, '$.seed.fontFamily'),
      fontFamilyMono: expectString(seedInput.fontFamilyMono, '$.seed.fontFamilyMono'),
      fontSizeBase: expectNumber(seedInput.fontSizeBase, '$.seed.fontSizeBase', 1),
      radiusBase: expectNumber(seedInput.radiusBase, '$.seed.radiusBase', 0),
      controlHeight: expectNumber(seedInput.controlHeight, '$.seed.controlHeight', 1),
    },
  }

  if (input.overrides !== undefined) {
    const overridesInput = expectRecord(input.overrides, '$.overrides')
    rejectUnknownKeys(overridesInput, new Set(['semantic', 'components']), '$.overrides')
    document.overrides = {}
    if (overridesInput.semantic !== undefined) {
      document.overrides.semantic = parseSemanticOverrides(
        overridesInput.semantic,
        '$.overrides.semantic',
      )
    }
    if (overridesInput.components !== undefined) {
      document.overrides.components = parseComponentOverrides(
        overridesInput.components,
        '$.overrides.components',
      )
    }
  }

  return canonicalizeThemeDocument(document)
}

export function parseThemeJson(json: string): ThemeDocument {
  let value: unknown
  try {
    value = JSON.parse(json)
  } catch (error) {
    throw new ThemeParseError('$', error instanceof Error ? error.message : 'invalid JSON')
  }
  return parseThemeDocument(value)
}

function compactOverrideRecord<T extends Record<string, string | null> | undefined>(
  record: T,
): Record<string, string> | undefined {
  if (!record) return undefined
  const entries = Object.entries(record)
    .filter((entry): entry is [string, string] => entry[1] !== null)
    .sort(([left], [right]) => left.localeCompare(right))
  return entries.length === 0 ? undefined : Object.fromEntries(entries)
}

function canonicalizeOverrides(overrides: ThemeOverrides | undefined): ThemeOverrides | undefined {
  if (!overrides) return undefined
  const result: ThemeOverrides = {}

  if (overrides.semantic) {
    const semantic: NonNullable<ThemeOverrides['semantic']> = {}
    for (const mode of THEME_MODES) {
      const compact = compactOverrideRecord(overrides.semantic[mode])
      if (compact) semantic[mode] = compact as SemanticModeOverrides
    }
    if (Object.keys(semantic).length > 0) result.semantic = semantic
  }

  if (overrides.components) {
    const components: Record<string, ComponentOverrides> = {}
    for (const componentId of Object.keys(overrides.components).sort()) {
      const source = overrides.components[componentId]
      const component: ComponentOverrides = {}
      const base = compactOverrideRecord(source.base)
      if (base) component.base = base

      const mode: ComponentOverrides['mode'] = {}
      for (const name of THEME_MODES) {
        const compact = compactOverrideRecord(source.mode?.[name])
        if (compact) mode[name] = compact
      }
      if (Object.keys(mode).length > 0) component.mode = mode

      const density: ComponentOverrides['density'] = {}
      for (const name of THEME_DENSITIES) {
        const compact = compactOverrideRecord(source.density?.[name])
        if (compact) density[name] = compact
      }
      if (Object.keys(density).length > 0) component.density = density

      if (Object.keys(component).length > 0) components[componentId] = component
    }
    if (Object.keys(components).length > 0) result.components = components
  }

  return Object.keys(result).length === 0 ? undefined : result
}

export function canonicalizeThemeDocument(document: ThemeDocument): ThemeDocument {
  const canonical: ThemeDocument = {
    schemaVersion: THEME_SCHEMA_VERSION,
    id: document.id,
    seed: {
      primary: document.seed.primary,
      neutral: document.seed.neutral,
      danger: document.seed.danger,
      success: document.seed.success,
      info: document.seed.info,
      warning: document.seed.warning,
      fontFamily: document.seed.fontFamily,
      fontFamilyMono: document.seed.fontFamilyMono,
      fontSizeBase: document.seed.fontSizeBase,
      radiusBase: document.seed.radiusBase,
      controlHeight: document.seed.controlHeight,
    },
  }
  const overrides = canonicalizeOverrides(document.overrides)
  if (overrides) canonical.overrides = overrides
  return canonical
}

export function stringifyThemeDocument(document: ThemeDocument): string {
  return `${JSON.stringify(canonicalizeThemeDocument(document), null, 2)}\n`
}

export type ThemeOverridePath =
  | { kind: 'semantic'; mode: ThemeMode; token: SemanticTokenName }
  | {
      kind: 'component'
      componentId: string
      layer: 'base' | 'mode' | 'density'
      variant?: ThemeMode | ThemeDensity
      token: string
    }

export function resetThemeOverride(
  document: ThemeDocument,
  path: ThemeOverridePath,
): ThemeDocument {
  const copy = structuredClone(document)
  if (path.kind === 'semantic') {
    delete copy.overrides?.semantic?.[path.mode]?.[path.token]
  } else {
    const component = copy.overrides?.components?.[path.componentId]
    if (path.layer === 'base') {
      delete component?.base?.[path.token]
    } else if (path.layer === 'mode' && path.variant) {
      delete component?.mode?.[path.variant as ThemeMode]?.[path.token]
    } else if (path.layer === 'density' && path.variant) {
      delete component?.density?.[path.variant as ThemeDensity]?.[path.token]
    }
  }
  return canonicalizeThemeDocument(copy)
}
