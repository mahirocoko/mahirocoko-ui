import type { ThemeDocument } from '@mahirocoko/theme'
import { DEFAULT_THEME } from '@mahirocoko/ui'

const APP_FONT_FAMILY =
  '"Manrope Variable", "Noto Sans Thai Variable", ui-sans-serif, system-ui, sans-serif'

const APP_THEME: ThemeDocument = {
  ...DEFAULT_THEME,
  id: 'mahirocoko-docs-app',
  seed: {
    ...DEFAULT_THEME.seed,
    fontFamily: APP_FONT_FAMILY,
  },
}

const APP_THEME_STORAGE_KEY = 'mahirocoko.ui.mode'

export { APP_FONT_FAMILY, APP_THEME, APP_THEME_STORAGE_KEY }
