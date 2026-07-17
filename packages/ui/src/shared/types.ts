import type { ButtonComponent } from '../button/types'
import type { CollapsibleComponent } from '../collapsible/types'
import type { DialogComponent } from '../dialog/types'
import type { SelectComponent } from '../select/types'
import type { TabsComponent } from '../tabs/types'
import type { TextFieldComponent } from '../text-field/types'

export interface IUIComponents {
  Button: ButtonComponent
  Collapsible: CollapsibleComponent
  TextField: TextFieldComponent
  Select: SelectComponent
  Dialog: DialogComponent
  Tabs: TabsComponent
}
