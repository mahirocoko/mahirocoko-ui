import type { ComponentType, ReactNode, Ref } from 'react'

export interface ICollapsibleProps {
  trigger: ReactNode
  children: ReactNode
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  disabled?: boolean
  discoverable?: boolean
  className?: string
  ref?: Ref<HTMLDivElement>
}

export type CollapsibleComponent = ComponentType<ICollapsibleProps>
