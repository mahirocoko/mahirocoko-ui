import type { ComponentType, ReactNode, Ref } from 'react'

export interface ISelectOption {
  value: string
  label: string
  description?: string
  disabled?: boolean
}

export interface ISelectProps {
  options: readonly ISelectOption[]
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

export type SelectComponent = ComponentType<ISelectProps>
