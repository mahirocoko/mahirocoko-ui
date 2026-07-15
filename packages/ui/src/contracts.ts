import type { ComponentType, HTMLInputTypeAttribute, ReactNode, Ref } from 'react'

export const BUTTON_COLORS = ['neutral', 'primary', 'danger'] as const
export const BUTTON_VARIANTS = ['solid', 'outlined', 'filled', 'text'] as const
export const BUTTON_SIZES = ['sm', 'md', 'lg'] as const

export type ButtonColor = (typeof BUTTON_COLORS)[number]
export type ButtonVariant = (typeof BUTTON_VARIANTS)[number]
export type ButtonSize = (typeof BUTTON_SIZES)[number]

export interface ButtonProps {
  children: ReactNode
  color?: ButtonColor
  variant?: ButtonVariant
  size?: ButtonSize
  pending?: boolean
  pendingLabel?: ReactNode
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
  name?: string
  value?: string
  form?: string
  leading?: ReactNode
  trailing?: ReactNode
  className?: string
  ref?: Ref<HTMLButtonElement>
  onClick?: () => void
}

export interface TextFieldProps {
  label: ReactNode
  description?: ReactNode
  errorMessage?: ReactNode
  leading?: ReactNode
  trailing?: ReactNode
  name?: string
  form?: string
  type?: HTMLInputTypeAttribute
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  placeholder?: string
  autoComplete?: string
  inputMode?: 'none' | 'text' | 'tel' | 'url' | 'email' | 'numeric' | 'decimal' | 'search'
  required?: boolean
  disabled?: boolean
  readOnly?: boolean
  invalid?: boolean
  className?: string
  ref?: Ref<HTMLInputElement>
}

export interface SelectOption {
  value: string
  label: string
  description?: string
  disabled?: boolean
}

export interface SelectProps {
  options: readonly SelectOption[]
  label: ReactNode
  description?: ReactNode
  errorMessage?: ReactNode
  placeholder?: string
  name?: string
  form?: string
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  required?: boolean
  disabled?: boolean
  readOnly?: boolean
  invalid?: boolean
  className?: string
  ref?: Ref<HTMLButtonElement>
}

export interface DialogFooterContext {
  close: () => void
}

export type DialogFooter = ReactNode | ((context: DialogFooterContext) => ReactNode)

export interface DialogProps {
  trigger: ReactNode
  title: ReactNode
  description?: ReactNode
  body?: ReactNode
  footer?: DialogFooter
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  dismissible?: boolean
  className?: string
  ref?: Ref<HTMLDivElement>
}

export type ButtonComponent = ComponentType<ButtonProps>
export type TextFieldComponent = ComponentType<TextFieldProps>
export type SelectComponent = ComponentType<SelectProps>
export type DialogComponent = ComponentType<DialogProps>

export interface UIComponents {
  Button: ButtonComponent
  TextField: TextFieldComponent
  Select: SelectComponent
  Dialog: DialogComponent
}
