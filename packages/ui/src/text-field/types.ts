import type { ComponentType, HTMLInputTypeAttribute, ReactNode, Ref } from 'react'

export interface ITextFieldProps {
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

export type TextFieldComponent = ComponentType<ITextFieldProps>
