import { createContext, type ReactNode, useContext, useEffect, useMemo } from 'react'

import { type CompileThemeOptions, compileTheme, type ResolvedTheme } from './compile.js'
import { applyThemeToElement } from './runtime.js'
import type { ThemeDocument } from './schema.js'

export interface ThemeProviderProps extends CompileThemeOptions {
  root: HTMLElement | null
  theme: ThemeDocument
  children: ReactNode
}

const ThemeContext = createContext<ResolvedTheme | null>(null)

export function ThemeProvider({
  root,
  theme,
  mode,
  density,
  components,
  children,
}: ThemeProviderProps) {
  const resolved = useMemo(
    () => compileTheme(theme, { mode, density, components }),
    [theme, mode, density, components],
  )

  useEffect(() => {
    if (!root) return
    const handle = applyThemeToElement(root, theme, { mode, density, components })
    return () => handle.dispose()
  }, [root, theme, mode, density, components])

  return <ThemeContext.Provider value={resolved}>{children}</ThemeContext.Provider>
}

export function useTheme(): ResolvedTheme {
  const theme = useContext(ThemeContext)
  if (!theme) throw new Error('useTheme must be used within a ThemeProvider')
  return theme
}
