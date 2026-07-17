import type { ComponentType, ReactNode, Ref } from 'react'

export interface ITabItem {
  value: string
  label: ReactNode
  content: ReactNode
  disabled?: boolean
}

export interface ITabsProps {
  items: readonly ITabItem[]
  label: string
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  orientation?: 'horizontal' | 'vertical'
  className?: string
  ref?: Ref<HTMLDivElement>
}

export type TabsComponent = ComponentType<ITabsProps>
