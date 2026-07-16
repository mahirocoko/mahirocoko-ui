import { converter, formatHex, interpolate, wcagContrast } from 'culori'

import type { ComponentThemeDefinition, ComponentThemeRegistry } from './metadata.js'
import {
  canonicalizeThemeDocument,
  type OpaqueHexColor,
  SEMANTIC_TOKEN_NAMES,
  type SemanticTokens,
  THEME_DENSITIES,
  THEME_MODES,
  type ThemeDensity,
  type ThemeDocument,
  type ThemeMode,
} from './schema.js'

export interface DensityTokens {
  controlHeight: string
  controlPaddingInline: string
  controlPaddingBlock: string
  controlGap: string
}

export interface GlobalTokens {
  colorPrimary: OpaqueHexColor
  colorNeutral: OpaqueHexColor
  colorDanger: OpaqueHexColor
  colorSuccess: OpaqueHexColor
  colorInfo: OpaqueHexColor
  colorWarning: OpaqueHexColor
  fontFamily: string
  fontFamilyMono: string
  fontSizeBase: string
  radiusBase: string
  controlHeightBase: string
}

export interface CompileThemeOptions {
  mode: ThemeMode
  density: ThemeDensity
  components?: ComponentThemeRegistry
}

export interface ResolvedTheme {
  id: string
  mode: ThemeMode
  density: ThemeDensity
  global: GlobalTokens
  semantic: SemanticTokens
  densityTokens: DensityTokens
  components: Record<string, Record<string, string>>
  variables: Record<`--${string}`, string>
}

const toOklch = converter('oklch')

function round(value: number): number {
  return Math.round(value * 1000) / 1000
}

function colorAt(seed: OpaqueHexColor, lightness: number, chromaLimit?: number): OpaqueHexColor {
  const color = toOklch(seed)
  if (!color) return seed
  const formatted = formatHex({
    ...color,
    l: lightness,
    c: chromaLimit === undefined ? color.c : Math.min(color.c ?? 0, chromaLimit),
    alpha: 1,
  })
  return formatted.toUpperCase() as OpaqueHexColor
}

function onColor(backgrounds: readonly OpaqueHexColor[]): OpaqueHexColor {
  const minimumWhite = Math.min(
    ...backgrounds.map((background) => wcagContrast(background, '#FFFFFF')),
  )
  const minimumBlack = Math.min(
    ...backgrounds.map((background) => wcagContrast(background, '#000000')),
  )
  return (minimumWhite >= minimumBlack ? '#FFFFFF' : '#000000') as OpaqueHexColor
}

function colorAtContrast(
  seed: OpaqueHexColor,
  initialLightness: number,
  chromaLimit: number,
  foreground: OpaqueHexColor,
  minimum = 4.5,
): OpaqueHexColor {
  let lightness = initialLightness
  for (let attempt = 0; attempt < 100; attempt += 1) {
    const background = colorAt(seed, lightness, chromaLimit)
    if (wcagContrast(background, foreground) >= minimum) return background
    lightness += foreground === '#000000' ? 0.01 : -0.01
    lightness = Math.max(0, Math.min(1, lightness))
  }
  return colorAt(seed, lightness, chromaLimit)
}

function mixColors(
  background: OpaqueHexColor,
  foreground: OpaqueHexColor,
  foregroundWeight: number,
): OpaqueHexColor {
  const mixed = formatHex(interpolate([background, foreground], 'oklab')(foregroundWeight))
  return mixed.toUpperCase() as OpaqueHexColor
}

function colorAtContrastAgainstBackgrounds(
  seed: OpaqueHexColor,
  initialLightness: number,
  chromaLimit: number,
  backgrounds: readonly OpaqueHexColor[],
  direction: 'darker' | 'lighter',
  minimum = 4.5,
): OpaqueHexColor {
  let lightness = initialLightness
  for (let attempt = 0; attempt < 100; attempt += 1) {
    const foreground = colorAt(seed, lightness, chromaLimit)
    if (backgrounds.every((background) => wcagContrast(foreground, background) >= minimum)) {
      return foreground
    }
    lightness += direction === 'lighter' ? 0.005 : -0.005
    lightness = Math.max(0, Math.min(1, lightness))
  }
  return colorAt(seed, lightness, chromaLimit)
}

interface ColorRole {
  base: OpaqueHexColor
  hover: OpaqueHexColor
  active: OpaqueHexColor
  on: OpaqueHexColor
  subtle: OpaqueHexColor
  subtleHover: OpaqueHexColor
  subtleActive: OpaqueHexColor
  onSubtle: OpaqueHexColor
  border: OpaqueHexColor
  text: OpaqueHexColor
}

type ColorRoleKind = 'chromatic' | 'neutral' | 'warning'

interface ColorRoleTargets {
  base: number
  hover: number
  active: number
  subtle: number
  subtleHover: number
  border: number
  text: number
}

function roleTargets(
  mode: ThemeMode,
  kind: ColorRoleKind,
  seedLightness: number,
): ColorRoleTargets {
  const dark = mode === 'dark'
  if (kind === 'neutral') {
    return dark
      ? {
          base: 0.86,
          hover: 0.92,
          active: 0.78,
          subtle: 0.22,
          subtleHover: 0.28,
          border: 0.56,
          text: 0.88,
        }
      : {
          base: 0.24,
          hover: 0.2,
          active: 0.16,
          subtle: 0.95,
          subtleHover: 0.91,
          border: 0.64,
          text: 0.25,
        }
  }
  if (kind === 'warning') {
    return dark
      ? {
          base: 0.78,
          hover: 0.84,
          active: 0.7,
          subtle: 0.22,
          subtleHover: 0.28,
          border: 0.59,
          text: 0.82,
        }
      : {
          base: 0.82,
          hover: 0.86,
          active: 0.76,
          subtle: 0.97,
          subtleHover: 0.93,
          border: 0.62,
          text: 0.34,
        }
  }
  const lightBase = Math.max(0.54, Math.min(0.86, seedLightness))
  return dark
    ? {
        base: 0.74,
        hover: 0.8,
        active: 0.66,
        subtle: 0.22,
        subtleHover: 0.28,
        border: 0.59,
        text: 0.8,
      }
    : {
        base: lightBase,
        hover: Math.max(0.46, lightBase - 0.045),
        active: Math.max(0.4, lightBase - 0.085),
        subtle: 0.965,
        subtleHover: 0.925,
        border: 0.61,
        text: 0.38,
      }
}

function deriveColorRole(
  seed: OpaqueHexColor,
  mode: ThemeMode,
  kind: ColorRoleKind,
  surface: OpaqueHexColor,
): ColorRole {
  const seedColor = toOklch(seed)
  const targets = roleTargets(mode, kind, seedColor?.l ?? 0.56)
  const neutral = kind === 'neutral'
  const baseChroma = neutral ? 0.018 : 0.26
  const initialStates = [targets.base, targets.hover, targets.active].map((lightness) =>
    colorAt(seed, lightness, baseChroma),
  )
  const on = onColor(initialStates)
  const [base, hover, active] = [targets.base, targets.hover, targets.active].map((lightness) =>
    colorAtContrast(seed, lightness, baseChroma, on),
  ) as [OpaqueHexColor, OpaqueHexColor, OpaqueHexColor]
  const subtle = colorAt(seed, targets.subtle, neutral ? 0.012 : mode === 'light' ? 0.065 : 0.055)
  const subtleHover = colorAt(
    seed,
    targets.subtleHover,
    neutral ? 0.016 : mode === 'light' ? 0.1 : 0.08,
  )
  const subtleActive = mixColors(subtleHover, base, 0.18)
  const fallbackText = colorAt(seed, targets.text, neutral ? 0.018 : 0.18)
  const text =
    mode === 'light' && !neutral
      ? colorAtContrastAgainstBackgrounds(seed, targets.base, baseChroma, [surface], 'darker')
      : fallbackText
  const onSubtle =
    mode === 'light' && !neutral
      ? colorAtContrastAgainstBackgrounds(
          seed,
          targets.base,
          baseChroma,
          [subtle, subtleHover, subtleActive],
          'darker',
        )
      : fallbackText

  return {
    base,
    hover,
    active,
    on,
    subtle,
    subtleHover,
    subtleActive,
    onSubtle,
    border: colorAt(seed, targets.border, neutral ? 0.018 : 0.16),
    text,
  }
}

export function deriveSemanticTokens(seed: ThemeDocument['seed'], mode: ThemeMode): SemanticTokens {
  const dark = mode === 'dark'
  const surface = colorAt(seed.neutral, dark ? 0.15 : 0.995, 0.012)
  const neutral = deriveColorRole(seed.neutral, mode, 'neutral', surface)
  const primary = deriveColorRole(seed.primary, mode, 'chromatic', surface)
  const danger = deriveColorRole(seed.danger, mode, 'chromatic', surface)
  const success = deriveColorRole(seed.success, mode, 'chromatic', surface)
  const info = deriveColorRole(seed.info, mode, 'chromatic', surface)
  const warning = deriveColorRole(seed.warning, mode, 'warning', surface)

  return {
    colorBackground: colorAt(seed.neutral, dark ? 0.105 : 0.98, 0.012),
    colorSurface: surface,
    colorSurfaceElevated: colorAt(seed.neutral, dark ? 0.19 : 1, 0.012),
    colorSurfaceMuted: colorAt(seed.neutral, dark ? 0.22 : 0.96, 0.012),
    colorText: colorAt(seed.neutral, dark ? 0.94 : 0.18, 0.012),
    colorTextMuted: colorAt(seed.neutral, dark ? 0.72 : 0.42, 0.012),
    colorTextDisabled: colorAt(seed.neutral, dark ? 0.52 : 0.58, 0.012),
    colorBorderSubtle: colorAt(seed.neutral, dark ? 0.26 : 0.89, 0.012),
    colorBorder: colorAt(seed.neutral, dark ? 0.34 : 0.77, 0.012),
    colorBorderStrong: colorAt(seed.neutral, dark ? 0.62 : 0.58, 0.012),
    colorNeutral: neutral.base,
    colorNeutralHover: neutral.hover,
    colorNeutralActive: neutral.active,
    colorOnNeutral: neutral.on,
    colorNeutralSubtle: neutral.subtle,
    colorNeutralSubtleHover: neutral.subtleHover,
    colorNeutralSubtleActive: neutral.subtleActive,
    colorOnNeutralSubtle: neutral.onSubtle,
    colorNeutralBorder: neutral.border,
    colorNeutralText: neutral.text,
    colorPrimary: primary.base,
    colorPrimaryHover: primary.hover,
    colorPrimaryActive: primary.active,
    colorOnPrimary: primary.on,
    colorPrimarySubtle: primary.subtle,
    colorPrimarySubtleHover: primary.subtleHover,
    colorPrimarySubtleActive: primary.subtleActive,
    colorOnPrimarySubtle: primary.onSubtle,
    colorPrimaryBorder: primary.border,
    colorPrimaryText: primary.text,
    colorDanger: danger.base,
    colorDangerHover: danger.hover,
    colorDangerActive: danger.active,
    colorOnDanger: danger.on,
    colorDangerSubtle: danger.subtle,
    colorDangerSubtleHover: danger.subtleHover,
    colorDangerSubtleActive: danger.subtleActive,
    colorOnDangerSubtle: danger.onSubtle,
    colorDangerBorder: danger.border,
    colorDangerText: danger.text,
    colorSuccess: success.base,
    colorSuccessHover: success.hover,
    colorSuccessActive: success.active,
    colorOnSuccess: success.on,
    colorSuccessSubtle: success.subtle,
    colorSuccessSubtleHover: success.subtleHover,
    colorSuccessSubtleActive: success.subtleActive,
    colorOnSuccessSubtle: success.onSubtle,
    colorSuccessBorder: success.border,
    colorSuccessText: success.text,
    colorInfo: info.base,
    colorInfoHover: info.hover,
    colorInfoActive: info.active,
    colorOnInfo: info.on,
    colorInfoSubtle: info.subtle,
    colorInfoSubtleHover: info.subtleHover,
    colorInfoSubtleActive: info.subtleActive,
    colorOnInfoSubtle: info.onSubtle,
    colorInfoBorder: info.border,
    colorInfoText: info.text,
    colorWarning: warning.base,
    colorWarningHover: warning.hover,
    colorWarningActive: warning.active,
    colorOnWarning: warning.on,
    colorWarningSubtle: warning.subtle,
    colorWarningSubtleHover: warning.subtleHover,
    colorWarningSubtleActive: warning.subtleActive,
    colorOnWarningSubtle: warning.onSubtle,
    colorWarningBorder: warning.border,
    colorWarningText: warning.text,
    colorFocusRing: primary.border,
  }
}

export function deriveDensityTokens(controlHeight: number, density: ThemeDensity): DensityTokens {
  const height = density === 'comfortable' ? controlHeight : Math.max(24, controlHeight - 6)
  return {
    controlHeight: `${round(height)}px`,
    controlPaddingInline: `${round(height * (density === 'comfortable' ? 0.375 : 0.3))}px`,
    controlPaddingBlock: `${round(height * 0.2)}px`,
    controlGap: `${round(height * (density === 'comfortable' ? 0.25 : 0.2))}px`,
  }
}

function globalTokens(document: ThemeDocument): GlobalTokens {
  return {
    colorPrimary: document.seed.primary,
    colorNeutral: document.seed.neutral,
    colorDanger: document.seed.danger,
    colorSuccess: document.seed.success,
    colorInfo: document.seed.info,
    colorWarning: document.seed.warning,
    fontFamily: document.seed.fontFamily,
    fontFamilyMono: document.seed.fontFamilyMono,
    fontSizeBase: `${round(document.seed.fontSizeBase)}px`,
    radiusBase: `${round(document.seed.radiusBase)}px`,
    controlHeightBase: `${round(document.seed.controlHeight)}px`,
  }
}

function applyValues(
  target: Record<string, string>,
  values: Readonly<Record<string, string | null>> | undefined,
  knownTokens?: ReadonlySet<string>,
) {
  if (!values) return
  for (const [token, value] of Object.entries(values)) {
    if (knownTokens && !knownTokens.has(token)) {
      throw new Error(`Unknown registered component token "${token}"`)
    }
    if (value !== null) target[token] = value
  }
}

function resolveComponent(
  definition: ComponentThemeDefinition,
  document: ThemeDocument,
  mode: ThemeMode,
  density: ThemeDensity,
): Record<string, string> {
  const tokens: Record<string, string> = {}
  const knownTokens = new Set(Object.keys(definition.tokens))
  applyValues(tokens, definition.defaults.base, knownTokens)
  applyValues(tokens, definition.defaults.mode?.[mode], knownTokens)
  applyValues(tokens, definition.defaults.density?.[density], knownTokens)

  const overrides = document.overrides?.components?.[definition.id]
  applyValues(tokens, overrides?.base, knownTokens)
  applyValues(tokens, overrides?.mode?.[mode], knownTokens)
  applyValues(tokens, overrides?.density?.[density], knownTokens)
  return Object.fromEntries(
    Object.entries(tokens).sort(([left], [right]) => left.localeCompare(right)),
  )
}

function resolveSemanticTokensFromCanonical(
  document: ThemeDocument,
  mode: ThemeMode,
): SemanticTokens {
  const semantic = deriveSemanticTokens(document.seed, mode)
  const authored = document.overrides?.semantic?.[mode]
  for (const token of SEMANTIC_TOKEN_NAMES) {
    const value = authored?.[token]
    if (value !== undefined && value !== null) semantic[token] = value
  }
  return semantic
}

/**
 * Resolves one complete mode palette. Authored semantic values are authoritative;
 * only missing values use seed-derived fallback generation.
 */
export function resolveSemanticTokens(document: ThemeDocument, mode: ThemeMode): SemanticTokens {
  return resolveSemanticTokensFromCanonical(canonicalizeThemeDocument(document), mode)
}

function kebabCase(value: string): string {
  return value
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/[^a-zA-Z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .toLowerCase()
}

function flattenVariables(
  global: GlobalTokens,
  semantic: SemanticTokens,
  density: DensityTokens,
  components: ResolvedTheme['components'],
): Record<`--${string}`, string> {
  const entries: Array<[`--${string}`, string]> = []
  for (const [name, value] of Object.entries(global)) {
    entries.push([`--mh-global-${kebabCase(name)}`, value])
  }
  for (const [name, value] of Object.entries(semantic)) {
    entries.push([`--mh-semantic-${kebabCase(name)}`, value])
  }
  for (const [name, value] of Object.entries(density)) {
    entries.push([`--mh-density-${kebabCase(name)}`, value])
  }
  for (const componentId of Object.keys(components).sort()) {
    for (const [name, value] of Object.entries(components[componentId])) {
      entries.push([`--mh-component-${kebabCase(componentId)}-${kebabCase(name)}`, value])
    }
  }
  entries.sort(([left], [right]) => left.localeCompare(right))
  return Object.fromEntries(entries) as Record<`--${string}`, string>
}

export function compileTheme(document: ThemeDocument, options: CompileThemeOptions): ResolvedTheme {
  const canonical = canonicalizeThemeDocument(document)
  const global = globalTokens(canonical)
  const semantic = resolveSemanticTokensFromCanonical(canonical, options.mode)

  const components: ResolvedTheme['components'] = {}
  for (const componentId of Object.keys(options.components ?? {}).sort()) {
    const definition = options.components?.[componentId]
    if (definition) {
      components[componentId] = resolveComponent(
        definition,
        canonical,
        options.mode,
        options.density,
      )
    }
  }
  const densityTokens = deriveDensityTokens(canonical.seed.controlHeight, options.density)

  return {
    id: canonical.id,
    mode: options.mode,
    density: options.density,
    global,
    semantic,
    densityTokens,
    components,
    variables: flattenVariables(global, semantic, densityTokens, components),
  }
}

export function compileInlineStyleObject(
  document: ThemeDocument,
  options: CompileThemeOptions,
): Record<`--${string}`, string> {
  return compileTheme(document, options).variables
}

export function compileInlineStyleString(
  document: ThemeDocument,
  options: CompileThemeOptions,
): string {
  return Object.entries(compileInlineStyleObject(document, options))
    .map(([name, value]) => `${name}:${value}`)
    .join(';')
}

function escapeAttribute(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\A ')
}

export function compileThemeCss(
  document: ThemeDocument,
  components?: ComponentThemeRegistry,
): string {
  const blocks: string[] = []
  for (const mode of THEME_MODES) {
    for (const density of THEME_DENSITIES) {
      const resolved = compileTheme(document, { mode, density, components })
      const declarations = Object.entries(resolved.variables)
        .map(([name, value]) => `  ${name}: ${value};`)
        .join('\n')
      blocks.push(
        `[data-mahiro-theme="${escapeAttribute(resolved.id)}"][data-mahiro-mode="${mode}"][data-mahiro-density="${density}"] {\n${declarations}\n}`,
      )
    }
  }
  return `${blocks.join('\n\n')}\n`
}

export function compileThemeTypeScript(document: ThemeDocument): string {
  const serialized = JSON.stringify(canonicalizeThemeDocument(document), null, 2)
  return `export const theme = ${serialized} as const\n`
}
