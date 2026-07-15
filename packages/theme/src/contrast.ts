import { parse, wcagContrast } from 'culori'

import { type CompileThemeOptions, compileTheme } from './compile.js'
import type { ComponentContrastPair, ComponentThemeRegistry } from './metadata.js'
import { SEMANTIC_TOKEN_NAMES, type SemanticTokenName, type ThemeDocument } from './schema.js'

export interface ContrastDiagnostic {
  id: string
  source: 'semantic' | 'component'
  componentId?: string
  foreground: string
  background: string
  ratio: number | null
  minimum: number
  passes: boolean
  description?: string
}

interface SemanticContrastPair {
  id: string
  foreground: SemanticTokenName
  background: SemanticTokenName
  minimum: number
}

const BASE_PAIRS: readonly SemanticContrastPair[] = [
  {
    id: 'text-on-background',
    foreground: 'colorText',
    background: 'colorBackground',
    minimum: 4.5,
  },
  {
    id: 'text-on-surface',
    foreground: 'colorText',
    background: 'colorSurface',
    minimum: 4.5,
  },
  {
    id: 'text-on-elevated-surface',
    foreground: 'colorText',
    background: 'colorSurfaceElevated',
    minimum: 4.5,
  },
  {
    id: 'muted-text-on-background',
    foreground: 'colorTextMuted',
    background: 'colorBackground',
    minimum: 4.5,
  },
  {
    id: 'strong-border-on-surface',
    foreground: 'colorBorderStrong',
    background: 'colorSurface',
    minimum: 3,
  },
  {
    id: 'focus-on-background',
    foreground: 'colorFocusRing',
    background: 'colorBackground',
    minimum: 3,
  },
  {
    id: 'focus-on-surface',
    foreground: 'colorFocusRing',
    background: 'colorSurface',
    minimum: 3,
  },
]

const COLOR_ROLES = ['Neutral', 'Primary', 'Danger', 'Success', 'Info', 'Warning'] as const

const ROLE_PAIRS: readonly SemanticContrastPair[] = COLOR_ROLES.flatMap((role) => {
  const slug = role.toLowerCase()
  const roleToken = (suffix = '') => `color${role}${suffix}` as SemanticTokenName
  const onToken = `colorOn${role}` as SemanticTokenName
  return [
    {
      id: `on-${slug}`,
      foreground: onToken,
      background: roleToken(),
      minimum: 4.5,
    },
    {
      id: `on-${slug}-hover`,
      foreground: onToken,
      background: roleToken('Hover'),
      minimum: 4.5,
    },
    {
      id: `on-${slug}-active`,
      foreground: onToken,
      background: roleToken('Active'),
      minimum: 4.5,
    },
    {
      id: `${slug}-text-on-surface`,
      foreground: roleToken('Text'),
      background: 'colorSurface' as const,
      minimum: 4.5,
    },
    {
      id: `${slug}-on-subtle`,
      foreground: `colorOn${role}Subtle` as SemanticTokenName,
      background: roleToken('Subtle'),
      minimum: 4.5,
    },
    {
      id: `${slug}-on-subtle-hover`,
      foreground: `colorOn${role}Subtle` as SemanticTokenName,
      background: roleToken('SubtleHover'),
      minimum: 4.5,
    },
    {
      id: `${slug}-on-subtle-active`,
      foreground: `colorOn${role}Subtle` as SemanticTokenName,
      background: roleToken('SubtleActive'),
      minimum: 4.5,
    },
    {
      id: `${slug}-border-on-surface`,
      foreground: roleToken('Border'),
      background: 'colorSurface' as const,
      minimum: 3,
    },
  ]
})

const CORE_PAIRS = [...BASE_PAIRS, ...ROLE_PAIRS]

function ratio(foreground: string, background: string): number | null {
  if (!parse(foreground) || !parse(background)) return null
  const value = wcagContrast(foreground, background)
  return Math.round(value * 100) / 100
}

function diagnostic(
  id: string,
  source: ContrastDiagnostic['source'],
  foreground: string,
  background: string,
  minimum: number,
  extra?: Pick<ContrastDiagnostic, 'componentId' | 'description'>,
): ContrastDiagnostic {
  const value = ratio(foreground, background)
  return {
    id,
    source,
    ...extra,
    foreground,
    background,
    ratio: value,
    minimum,
    passes: value !== null && value >= minimum,
  }
}

function resolvePairValue(
  reference: string,
  componentTokens: Readonly<Record<string, string>>,
  semanticTokens: Readonly<Record<string, string>>,
): string {
  const componentName = reference.replace(/^component\./, '')
  if (componentTokens[componentName] !== undefined) return componentTokens[componentName]

  const semanticName = reference.replace(/^semantic\./, '')
  if (
    (SEMANTIC_TOKEN_NAMES as readonly string[]).includes(semanticName) &&
    semanticTokens[semanticName] !== undefined
  ) {
    return semanticTokens[semanticName]
  }
  return reference
}

function componentDiagnostic(
  componentId: string,
  pair: ComponentContrastPair,
  componentTokens: Readonly<Record<string, string>>,
  semanticTokens: Readonly<Record<string, string>>,
): ContrastDiagnostic {
  return diagnostic(
    pair.id,
    'component',
    resolvePairValue(pair.foreground, componentTokens, semanticTokens),
    resolvePairValue(pair.background, componentTokens, semanticTokens),
    pair.minimum ?? 4.5,
    { componentId, description: pair.description },
  )
}

export function diagnoseThemeContrast(
  document: ThemeDocument,
  options: CompileThemeOptions,
): ContrastDiagnostic[] {
  const resolved = compileTheme(document, options)
  const diagnostics: ContrastDiagnostic[] = CORE_PAIRS.map(
    ({ id, foreground, background, minimum }) =>
      diagnostic(
        id,
        'semantic',
        resolved.semantic[foreground],
        resolved.semantic[background],
        minimum,
      ),
  )

  const registry: ComponentThemeRegistry = options.components ?? {}
  for (const componentId of Object.keys(registry).sort()) {
    const definition = registry[componentId]
    const tokens = resolved.components[componentId] ?? {}
    for (const pair of definition.metadata?.contrastPairs ?? []) {
      diagnostics.push(componentDiagnostic(componentId, pair, tokens, resolved.semantic))
    }
  }
  return diagnostics
}
