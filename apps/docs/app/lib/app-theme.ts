import type { ThemeDocument } from '@mahirocoko/theme'
import { DEFAULT_THEME } from '@mahirocoko/ui'

const APP_FONT_FAMILY =
  '"Manrope Variable", "Noto Sans Thai Variable", ui-sans-serif, system-ui, sans-serif'
const APP_FONT_FAMILY_MONO =
  'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace'

const APP_THEME: ThemeDocument = {
  ...DEFAULT_THEME,
  id: 'mahirocoko-docs-app',
  seed: {
    ...DEFAULT_THEME.seed,
    fontFamily: APP_FONT_FAMILY,
    fontFamilyMono: APP_FONT_FAMILY_MONO,
  },
}

const APP_THEME_STORAGE_KEY = 'mahirocoko.ui.mode'

export { APP_FONT_FAMILY, APP_FONT_FAMILY_MONO, APP_THEME, APP_THEME_STORAGE_KEY }
