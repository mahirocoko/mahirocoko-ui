import type { ButtonComponent } from '../button/types'
import type { DialogComponent } from '../dialog/types'
import type { SelectComponent } from '../select/types'
import type { TextFieldComponent } from '../text-field/types'

export interface IUIComponents {
  Button: ButtonComponent
  TextField: TextFieldComponent
  Select: SelectComponent
  Dialog: DialogComponent
}
