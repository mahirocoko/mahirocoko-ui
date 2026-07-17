import { createComponentRegistry } from '@mahirocoko/theme'
import { BUTTON_THEME } from '../button/theme'
import { FIELD_THEME } from '../field/theme'

export { DEFAULT_THEME } from './default-theme'

export const UI_COMPONENT_THEMES = createComponentRegistry([BUTTON_THEME, FIELD_THEME])
