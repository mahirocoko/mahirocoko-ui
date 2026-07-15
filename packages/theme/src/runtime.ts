import { type CompileThemeOptions, compileTheme, type ResolvedTheme } from './compile.js'
import type { ThemeDocument } from './schema.js'

export interface ThemeRuntimeHandle {
  readonly root: HTMLElement
  readonly resolved: ResolvedTheme
  update(document: ThemeDocument, options: CompileThemeOptions): ResolvedTheme
  dispose(): void
}

interface AttributeSnapshot {
  present: boolean
  value: string | null
}

const ATTRIBUTE_NAMES = ['data-mahiro-theme', 'data-mahiro-mode', 'data-mahiro-density'] as const

function captureAttribute(root: HTMLElement, name: string): AttributeSnapshot {
  return { present: root.hasAttribute(name), value: root.getAttribute(name) }
}

function restoreAttribute(root: HTMLElement, name: string, snapshot: AttributeSnapshot) {
  if (snapshot.present) root.setAttribute(name, snapshot.value ?? '')
  else root.removeAttribute(name)
}

export function applyThemeToElement(
  root: HTMLElement,
  document: ThemeDocument,
  options: CompileThemeOptions,
): ThemeRuntimeHandle {
  const originalAttributes = Object.fromEntries(
    ATTRIBUTE_NAMES.map((name) => [name, captureAttribute(root, name)]),
  ) as Record<(typeof ATTRIBUTE_NAMES)[number], AttributeSnapshot>
  const originalVariables = new Map<string, { value: string; priority: string }>()
  let appliedVariables = new Set<string>()
  let disposed = false
  let resolved = compileTheme(document, options)

  const applyResolved = (next: ResolvedTheme) => {
    const nextNames = new Set(Object.keys(next.variables))
    for (const name of appliedVariables) {
      if (nextNames.has(name)) continue
      const original = originalVariables.get(name)
      if (original?.value) root.style.setProperty(name, original.value, original.priority)
      else root.style.removeProperty(name)
    }
    for (const [name, value] of Object.entries(next.variables)) {
      if (!originalVariables.has(name)) {
        originalVariables.set(name, {
          value: root.style.getPropertyValue(name),
          priority: root.style.getPropertyPriority(name),
        })
      }
      root.style.setProperty(name, value)
    }
    root.setAttribute('data-mahiro-theme', next.id)
    root.setAttribute('data-mahiro-mode', next.mode)
    root.setAttribute('data-mahiro-density', next.density)
    appliedVariables = nextNames
    resolved = next
  }

  applyResolved(resolved)

  return {
    root,
    get resolved() {
      return resolved
    },
    update(nextDocument, nextOptions) {
      if (disposed) throw new Error('Cannot update a disposed theme runtime')
      const next = compileTheme(nextDocument, nextOptions)
      applyResolved(next)
      return next
    },
    dispose() {
      if (disposed) return
      for (const name of appliedVariables) {
        const original = originalVariables.get(name)
        if (original?.value) root.style.setProperty(name, original.value, original.priority)
        else root.style.removeProperty(name)
      }
      for (const name of ATTRIBUTE_NAMES) restoreAttribute(root, name, originalAttributes[name])
      appliedVariables.clear()
      disposed = true
    },
  }
}
