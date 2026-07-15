import type { ThemeDensity, ThemeMode } from './schema.js'

export type ComponentTokenKind = 'color' | 'dimension' | 'font' | 'other'

export interface ComponentTokenMetadata {
  description: string
  kind: ComponentTokenKind
}

export interface ComponentContrastPair {
  id: string
  foreground: string
  background: string
  minimum?: number
  description?: string
}

export interface ComponentThemeMetadata {
  label?: string
  description?: string
  contrastPairs?: readonly ComponentContrastPair[]
}

export interface ComponentThemeDefaults {
  base: Readonly<Record<string, string>>
  mode?: Partial<Record<ThemeMode, Readonly<Record<string, string>>>>
  density?: Partial<Record<ThemeDensity, Readonly<Record<string, string>>>>
}

export interface ComponentThemeDefinition {
  id: string
  tokens: Readonly<Record<string, ComponentTokenMetadata>>
  defaults: ComponentThemeDefaults
  metadata?: ComponentThemeMetadata
}

export type ComponentThemeRegistry = Readonly<Record<string, ComponentThemeDefinition>>

export function defineComponentTheme(
  definition: ComponentThemeDefinition,
): ComponentThemeDefinition {
  const knownTokens = new Set(Object.keys(definition.tokens))
  const validateLayer = (layer: string, values: Readonly<Record<string, string>>) => {
    for (const token of Object.keys(values)) {
      if (!knownTokens.has(token)) {
        throw new Error(`Unknown token "${token}" in ${definition.id} defaults.${layer}`)
      }
    }
  }

  validateLayer('base', definition.defaults.base)
  for (const [mode, values] of Object.entries(definition.defaults.mode ?? {})) {
    validateLayer(`mode.${mode}`, values)
  }
  for (const [density, values] of Object.entries(definition.defaults.density ?? {})) {
    validateLayer(`density.${density}`, values)
  }
  return definition
}

export function createComponentRegistry(
  definitions: readonly ComponentThemeDefinition[],
): ComponentThemeRegistry {
  const registry: Record<string, ComponentThemeDefinition> = {}
  for (const definition of definitions) {
    if (registry[definition.id]) {
      throw new Error(`Duplicate component theme definition "${definition.id}"`)
    }
    registry[definition.id] = defineComponentTheme(definition)
  }
  return registry
}
