import { readdir, readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import type { ReactNode } from 'react'
import { describe, expect, expectTypeOf, it } from 'vitest'
import {
  BUTTON_COLORS,
  BUTTON_SIZES,
  BUTTON_VARIANTS,
  type ButtonComponent,
  type CollapsibleComponent,
  type DialogComponent,
  type IButtonProps,
  type ICollapsibleProps,
  type IDialogProps,
  type ISelectOption,
  type ISelectProps,
  type ITabItem,
  type ITabsProps,
  type ITextFieldProps,
  type IUIComponents,
  type SelectComponent,
  type TabsComponent,
  type TextFieldComponent,
} from '../src'
import { BUTTON_CLASSES } from '../src/button/classes'
import { buttonVariants } from '../src/button/variants'
import { COLLAPSIBLE_CLASSES } from '../src/collapsible/classes'
import { DIALOG_CLASSES } from '../src/dialog/classes'
import { FIELD_CLASSES } from '../src/field/classes'
import { SELECT_CLASSES } from '../src/select/classes'
import { cn } from '../src/shared/cn'
import { UI_DATA_ATTRIBUTES } from '../src/shared/data-attributes'
import { TABS_CLASSES } from '../src/tabs/classes'

const declarationPath = resolve(process.cwd(), 'dist/index.d.mts')

const button: ButtonComponent = () => null
const collapsible: CollapsibleComponent = () => null
const textField: TextFieldComponent = () => null
const select: SelectComponent = () => null
const dialog: DialogComponent = () => null
const tabs: TabsComponent = () => null

const components: IUIComponents = {
  Button: button,
  Collapsible: collapsible,
  TextField: textField,
  Select: select,
  Dialog: dialog,
  Tabs: tabs,
}

void components

describe('public contract', () => {
  it('exposes only the frozen prop names', () => {
    expectTypeOf<keyof IButtonProps>().toEqualTypeOf<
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
    expectTypeOf<keyof ITextFieldProps>().toEqualTypeOf<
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
    expectTypeOf<keyof ISelectProps>().toEqualTypeOf<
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
    expectTypeOf<keyof IDialogProps>().toEqualTypeOf<
      | 'trigger'
      | 'title'
      | 'description'
      | 'body'
      | 'footer'
      | 'open'
      | 'defaultOpen'
      | 'onOpenChange'
      | 'dismissible'
      | 'closeLabel'
      | 'className'
      | 'ref'
    >()
    expectTypeOf<keyof ICollapsibleProps>().toEqualTypeOf<
      | 'trigger'
      | 'children'
      | 'open'
      | 'defaultOpen'
      | 'onOpenChange'
      | 'disabled'
      | 'discoverable'
      | 'className'
      | 'ref'
    >()
    expectTypeOf<keyof ITabsProps>().toEqualTypeOf<
      | 'items'
      | 'label'
      | 'value'
      | 'defaultValue'
      | 'onValueChange'
      | 'orientation'
      | 'className'
      | 'ref'
    >()
    expectTypeOf<ITabItem>().toEqualTypeOf<{
      value: string
      label: ReactNode
      content: ReactNode
      disabled?: boolean
    }>()
  })

  it('keeps Button color and emphasis as separate owned axes', () => {
    expect(BUTTON_COLORS).toEqual(['neutral', 'primary', 'danger'])
    expect(BUTTON_VARIANTS).toEqual(['solid', 'outlined', 'filled', 'text'])
    expect(BUTTON_SIZES).toEqual(['sm', 'md', 'lg'])

    expectTypeOf<IButtonProps['onClick']>().toEqualTypeOf<(() => void) | undefined>()
    expectTypeOf<IButtonProps['className']>().toEqualTypeOf<string | undefined>()
  })

  it('keeps value and open callbacks normalized', () => {
    expectTypeOf<ITextFieldProps['onValueChange']>().toEqualTypeOf<
      ((value: string) => void) | undefined
    >()
    expectTypeOf<ISelectProps['onValueChange']>().toEqualTypeOf<
      ((value: string) => void) | undefined
    >()
    expectTypeOf<ISelectProps['onOpenChange']>().toEqualTypeOf<
      ((open: boolean) => void) | undefined
    >()
    expectTypeOf<IDialogProps['onOpenChange']>().toEqualTypeOf<
      ((open: boolean) => void) | undefined
    >()
    expectTypeOf<ICollapsibleProps['onOpenChange']>().toEqualTypeOf<
      ((open: boolean) => void) | undefined
    >()
    expectTypeOf<ITabsProps['onValueChange']>().toEqualTypeOf<
      ((value: string) => void) | undefined
    >()
  })

  it('keeps select options data-owned and readonly', () => {
    expectTypeOf<ISelectProps['options']>().toEqualTypeOf<readonly ISelectOption[]>()
    expectTypeOf<ISelectOption>().toEqualTypeOf<{
      value: string
      label: string
      description?: string
      disabled?: boolean
    }>()
  })

  it('emits declarations without either candidate foundation', async () => {
    const declaration = await readFile(declarationPath, 'utf8')

    expect(declaration).toContain('interface IButtonProps')
    expect(declaration).toContain('interface ITextFieldProps')
    expect(declaration).toContain('interface ISelectProps')
    expect(declaration).toContain('interface IDialogProps')
    expect(declaration).toContain('interface ICollapsibleProps')
    expect(declaration).toContain('interface ITabsProps')
    expect(declaration).toContain('interface ITabItem')
    expect(declaration).not.toMatch(/interface (Button|TextField|Select|Dialog)Props/)
    expect(declaration).not.toMatch(/react-aria|@base-ui|lucide-react|ReactAria|BaseUI/i)
    expect(declaration).not.toContain('asChild')
    expect(declaration).not.toContain('render:')
  })
})

describe('normalized presentation hooks', () => {
  it('keeps each component implementation inside its owner domain', async () => {
    const sourceRoot = resolve(process.cwd(), 'src')
    const rootEntries = await readdir(sourceRoot)

    expect(rootEntries).not.toEqual(
      expect.arrayContaining(['button.tsx', 'dialog.tsx', 'select.tsx', 'text-field.tsx']),
    )

    const requiredDomainFiles = {
      button: [
        'index.ts',
        'button.tsx',
        'constants.ts',
        'variants.ts',
        'theme.ts',
        'types.ts',
        'styles.css',
      ],
      collapsible: ['index.ts', 'collapsible.tsx', 'classes.ts', 'variants.ts', 'types.ts'],
      dialog: ['index.ts', 'dialog.tsx', 'types.ts', 'variants.ts'],
      field: ['classes.ts', 'theme.ts', 'variants.ts'],
      select: ['index.ts', 'select.tsx', 'types.ts', 'variants.ts'],
      tabs: ['index.ts', 'tabs.tsx', 'classes.ts', 'variants.ts', 'types.ts'],
      'text-field': ['index.ts', 'text-field.tsx', 'types.ts', 'variants.ts'],
      theme: ['index.ts', 'default-theme.ts', 'default-semantic-palettes.ts', 'styles.css'],
    } as const

    for (const [domain, requiredFiles] of Object.entries(requiredDomainFiles)) {
      const domainEntries = await readdir(resolve(sourceRoot, domain))
      expect(domainEntries, domain).toEqual(expect.arrayContaining([...requiredFiles]))
    }

    const sourceFiles = await readdir(sourceRoot, { recursive: true })
    expect(sourceFiles.filter((path) => path.endsWith('icons.tsx'))).toEqual([])
  })

  it('separates runtime constants and derives Button axes from CVA variants', async () => {
    const sourceRoot = resolve(process.cwd(), 'src/button')
    const [constantsSource, typesSource, variantsSource] = await Promise.all([
      readFile(resolve(sourceRoot, 'constants.ts'), 'utf8'),
      readFile(resolve(sourceRoot, 'types.ts'), 'utf8'),
      readFile(resolve(sourceRoot, 'variants.ts'), 'utf8'),
    ])

    expect(constantsSource).toContain('BUTTON_COLORS')
    expect(constantsSource).toContain('BUTTON_VARIANTS')
    expect(typesSource).toContain('VariantProps<typeof buttonVariants>')
    expect(typesSource).not.toMatch(/export const BUTTON_/)
    expect(variantsSource).toContain('export const buttonVariants = cva(')
  })

  it('uses the selected Lucide structural icons without an owned icon wrapper', async () => {
    const sourceRoot = resolve(process.cwd(), 'src')
    const [buttonSource, collapsibleSource, textFieldSource, selectSource, dialogSource] =
      await Promise.all([
        readFile(resolve(sourceRoot, 'button/button.tsx'), 'utf8'),
        readFile(resolve(sourceRoot, 'collapsible/collapsible.tsx'), 'utf8'),
        readFile(resolve(sourceRoot, 'text-field/text-field.tsx'), 'utf8'),
        readFile(resolve(sourceRoot, 'select/select.tsx'), 'utf8'),
        readFile(resolve(sourceRoot, 'dialog/dialog.tsx'), 'utf8'),
      ])
    const componentSource = [
      buttonSource,
      collapsibleSource,
      textFieldSource,
      selectSource,
      dialogSource,
    ].join('\n')

    expect(buttonSource).toContain("import { LoaderCircle } from 'lucide-react'")
    expect(textFieldSource).toContain("import { CircleAlert } from 'lucide-react'")
    expect(selectSource).toContain("import { Check, ChevronDown } from 'lucide-react'")
    expect(dialogSource).toContain("import { X } from 'lucide-react'")
    expect(collapsibleSource).toContain("import { ChevronDown } from 'lucide-react'")
    expect(componentSource).not.toContain('<svg')
  })

  it('keeps class names and data attributes stable', () => {
    expect(BUTTON_CLASSES).toEqual({
      root: 'mk-button',
      leading: 'mk-button-leading',
      trailing: 'mk-button-trailing',
      spinner: 'mk-button-spinner',
      label: 'mk-button-label',
    })
    expect(FIELD_CLASSES).toEqual({
      root: 'mk-field',
      label: 'mk-field-label',
      description: 'mk-field-description',
      error: 'mk-field-error',
      errorIcon: 'mk-field-error-icon',
      errorMark: 'mk-field-error-mark',
      inputFrame: 'mk-input-frame',
      input: 'mk-input',
      leading: 'mk-input-leading',
      trailing: 'mk-input-trailing',
    })
    expect(SELECT_CLASSES).toEqual({
      trigger: 'mk-select-trigger',
      icon: 'mk-select-icon',
      positioner: 'mk-select-positioner',
      popover: 'mk-select-popover',
      list: 'mk-select-list',
      option: 'mk-select-option',
      optionCopy: 'mk-select-option-copy',
      optionLabel: 'mk-select-option-label',
      optionDescription: 'mk-select-option-description',
      optionIndicator: 'mk-select-option-indicator',
    })
    expect(DIALOG_CLASSES).toEqual({
      overlay: 'mk-dialog-overlay',
      viewport: 'mk-dialog-viewport',
      content: 'mk-dialog-content',
      header: 'mk-dialog-header',
      title: 'mk-dialog-title',
      description: 'mk-dialog-description',
      close: 'mk-dialog-close',
      body: 'mk-dialog-body',
      footer: 'mk-dialog-footer',
    })
    expect(COLLAPSIBLE_CLASSES).toEqual({
      root: 'mk-collapsible',
      trigger: 'mk-collapsible-trigger',
      label: 'mk-collapsible-label',
      indicator: 'mk-collapsible-indicator',
      panel: 'mk-collapsible-panel',
    })
    expect(TABS_CLASSES).toEqual({
      root: 'mk-tabs',
      list: 'mk-tabs-list',
      tab: 'mk-tabs-tab',
      panel: 'mk-tabs-panel',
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

  it('keeps class variants and state styling deterministic and foundation-neutral', async () => {
    const buttonClassName = buttonVariants({ color: 'primary', variant: 'solid', size: 'md' })
    const serializedSlots = JSON.stringify({
      field: FIELD_CLASSES,
      select: SELECT_CLASSES,
      dialog: DIALOG_CLASSES,
    })
    const stylesRoot = resolve(process.cwd(), 'src')
    const presentationSources = await Promise.all(
      [
        'styles.css',
        'button/styles.css',
        'button/variants.ts',
        'collapsible/variants.ts',
        'field/variants.ts',
        'text-field/variants.ts',
        'select/variants.ts',
        'tabs/variants.ts',
        'dialog/variants.ts',
      ].map((path) => readFile(resolve(stylesRoot, path), 'utf8')),
    )
    const presentationSource = presentationSources.join('\n')

    expect(buttonClassName).toContain('mk-button')
    expect(buttonClassName).toContain('bg-[var(--mk-button-tone)]')
    expect(buttonClassName).toContain('[--mk-button-tone:var(--mh-semantic-color-primary)]')
    expect(buttonClassName).toContain('[line-height:20px]')
    expect(serializedSlots).toContain('mk-select-option')
    expect(presentationSource).toContain('--mk-')
    expect(presentationSource).toContain('--ds-')
    expect(presentationSource).toContain('data-focus-visible')
    expect(presentationSource).toContain('data-[highlighted]')
    expect(buttonClassName).not.toMatch(/react-aria|base-ui/i)
    expect(serializedSlots).not.toMatch(/react-aria|base-ui/i)
    expect(presentationSource).not.toMatch(/react-aria|base-ui/i)
    expect(buttonClassName).toBe(buttonVariants({ color: 'primary', variant: 'solid', size: 'md' }))
  })

  it('merges conflicting Tailwind utilities with the last caller winning', () => {
    expect(cn('px-2 rounded-lg text-sm', false, 'px-8 rounded-none text-lg')).toBe(
      'px-8 rounded-none text-lg',
    )
  })
})

// @ts-expect-error The label slot is required.
const textFieldWithoutLabel: ITextFieldProps = {}
// @ts-expect-error Select options cannot be JSX item collections.
const selectWithChildren: ISelectProps = { label: 'Label', options: [], children: null }
// @ts-expect-error Foundation-specific polymorphism is outside v0.
const polymorphicButton: IButtonProps = { children: 'Save', asChild: true }
// @ts-expect-error Button callbacks intentionally expose no upstream event.
const buttonWithEvent: IButtonProps = { children: 'Save', onClick: (_event) => undefined }

void textFieldWithoutLabel
void selectWithChildren
void polymorphicButton
void buttonWithEvent
