import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { describe, expect, expectTypeOf, it } from 'vitest'
import {
  BUTTON_COLORS,
  BUTTON_SIZES,
  BUTTON_VARIANTS,
  type ButtonComponent,
  type ButtonProps,
  type DialogComponent,
  type DialogProps,
  type SelectComponent,
  type SelectOption,
  type SelectProps,
  type TextFieldComponent,
  type TextFieldProps,
  type UIComponents,
} from '../src'
import { UI_CLASS_NAMES, UI_DATA_ATTRIBUTES } from '../src/constants'
import { UI_CLASS_RECIPES } from '../src/recipes'

const declarationPath = resolve(process.cwd(), 'dist/index.d.mts')

const button: ButtonComponent = () => null
const textField: TextFieldComponent = () => null
const select: SelectComponent = () => null
const dialog: DialogComponent = () => null

const components: UIComponents = {
  Button: button,
  TextField: textField,
  Select: select,
  Dialog: dialog,
}

void components

describe('public contract', () => {
  it('exposes only the frozen prop names', () => {
    expectTypeOf<keyof ButtonProps>().toEqualTypeOf<
      | 'children'
      | 'color'
      | 'variant'
      | 'size'
      | 'pending'
      | 'pendingLabel'
      | 'disabled'
      | 'type'
      | 'name'
      | 'value'
      | 'form'
      | 'leading'
      | 'trailing'
      | 'className'
      | 'ref'
      | 'onClick'
    >()
    expectTypeOf<keyof TextFieldProps>().toEqualTypeOf<
      | 'label'
      | 'description'
      | 'errorMessage'
      | 'leading'
      | 'trailing'
      | 'name'
      | 'form'
      | 'type'
      | 'value'
      | 'defaultValue'
      | 'onValueChange'
      | 'placeholder'
      | 'autoComplete'
      | 'inputMode'
      | 'required'
      | 'disabled'
      | 'readOnly'
      | 'invalid'
      | 'className'
      | 'ref'
    >()
    expectTypeOf<keyof SelectProps>().toEqualTypeOf<
      | 'options'
      | 'label'
      | 'description'
      | 'errorMessage'
      | 'placeholder'
      | 'name'
      | 'form'
      | 'value'
      | 'defaultValue'
      | 'onValueChange'
      | 'open'
      | 'defaultOpen'
      | 'onOpenChange'
      | 'required'
      | 'disabled'
      | 'readOnly'
      | 'invalid'
      | 'className'
      | 'ref'
    >()
    expectTypeOf<keyof DialogProps>().toEqualTypeOf<
      | 'trigger'
      | 'title'
      | 'description'
      | 'body'
      | 'footer'
      | 'open'
      | 'defaultOpen'
      | 'onOpenChange'
      | 'dismissible'
      | 'className'
      | 'ref'
    >()
  })

  it('keeps Button color and emphasis as separate owned axes', () => {
    expect(BUTTON_COLORS).toEqual(['neutral', 'primary', 'danger'])
    expect(BUTTON_VARIANTS).toEqual(['solid', 'outlined', 'filled', 'text'])
    expect(BUTTON_SIZES).toEqual(['sm', 'md', 'lg'])

    expectTypeOf<ButtonProps['onClick']>().toEqualTypeOf<(() => void) | undefined>()
    expectTypeOf<ButtonProps['className']>().toEqualTypeOf<string | undefined>()
  })

  it('keeps value and open callbacks normalized', () => {
    expectTypeOf<TextFieldProps['onValueChange']>().toEqualTypeOf<
      ((value: string) => void) | undefined
    >()
    expectTypeOf<SelectProps['onValueChange']>().toEqualTypeOf<
      ((value: string) => void) | undefined
    >()
    expectTypeOf<SelectProps['onOpenChange']>().toEqualTypeOf<
      ((open: boolean) => void) | undefined
    >()
    expectTypeOf<DialogProps['onOpenChange']>().toEqualTypeOf<
      ((open: boolean) => void) | undefined
    >()
  })

  it('keeps select options data-owned and readonly', () => {
    expectTypeOf<SelectProps['options']>().toEqualTypeOf<readonly SelectOption[]>()
    expectTypeOf<SelectOption>().toEqualTypeOf<{
      value: string
      label: string
      description?: string
      disabled?: boolean
    }>()
  })

  it('emits declarations without either candidate foundation', async () => {
    const declaration = await readFile(declarationPath, 'utf8')

    expect(declaration).not.toMatch(/react-aria|@base-ui|ReactAria|BaseUI/i)
    expect(declaration).not.toContain('asChild')
    expect(declaration).not.toContain('render:')
  })
})

describe('normalized presentation hooks', () => {
  it('keeps class names and data attributes stable', () => {
    expect(UI_CLASS_NAMES).toEqual({
      button: 'mk-button',
      field: 'mk-field',
      fieldLabel: 'mk-field-label',
      fieldDescription: 'mk-field-description',
      fieldError: 'mk-field-error',
      inputFrame: 'mk-input-frame',
      input: 'mk-input',
      inputLeading: 'mk-input-leading',
      inputTrailing: 'mk-input-trailing',
      selectTrigger: 'mk-select-trigger',
      selectPopover: 'mk-select-popover',
      selectList: 'mk-select-list',
      selectOption: 'mk-select-option',
      dialogOverlay: 'mk-dialog-overlay',
      dialogContent: 'mk-dialog-content',
      dialogHeader: 'mk-dialog-header',
      dialogTitle: 'mk-dialog-title',
      dialogDescription: 'mk-dialog-description',
      dialogBody: 'mk-dialog-body',
      dialogFooter: 'mk-dialog-footer',
    })
    expect(UI_DATA_ATTRIBUTES).toEqual({
      disabled: 'data-disabled',
      invalid: 'data-invalid',
      pending: 'data-pending',
      open: 'data-open',
      selected: 'data-selected',
      highlighted: 'data-highlighted',
      focusVisible: 'data-focus-visible',
    })
  })

  it('keeps class recipes and state styling deterministic and foundation-neutral', async () => {
    const serialized = JSON.stringify(UI_CLASS_RECIPES)
    const stylesheet = await readFile(resolve(process.cwd(), 'src/styles.css'), 'utf8')

    expect(serialized).toContain('mk-button')
    expect(serialized).toContain('mk-select-option')
    expect(stylesheet).toContain('--mk-')
    expect(stylesheet).toContain('--ds-')
    expect(stylesheet).toContain('[data-focus-visible]')
    expect(stylesheet).toContain('[data-highlighted]')
    expect(serialized).not.toMatch(/react-aria|base-ui/i)
    expect(stylesheet).not.toMatch(/react-aria|base-ui/i)
    expect(serialized).toBe(JSON.stringify(UI_CLASS_RECIPES))
  })
})

// @ts-expect-error The label slot is required.
const textFieldWithoutLabel: TextFieldProps = {}
// @ts-expect-error Select options cannot be JSX item collections.
const selectWithChildren: SelectProps = { label: 'Label', options: [], children: null }
// @ts-expect-error Foundation-specific polymorphism is outside v0.
const polymorphicButton: ButtonProps = { children: 'Save', asChild: true }
// @ts-expect-error Button callbacks intentionally expose no upstream event.
const buttonWithEvent: ButtonProps = { children: 'Save', onClick: (_event) => undefined }

void textFieldWithoutLabel
void selectWithChildren
void polymorphicButton
void buttonWithEvent
