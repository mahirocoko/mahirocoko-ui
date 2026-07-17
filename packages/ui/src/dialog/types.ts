import type { ComponentType, ReactNode, Ref } from 'react'

export interface IDialogFooterContext {
  close: () => void
}

export type DialogFooter = ReactNode | ((context: IDialogFooterContext) => ReactNode)

export interface IDialogProps {
  trigger: ReactNode
  title: ReactNode
  description?: ReactNode
  body?: ReactNode
  footer?: DialogFooter
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  dismissible?: boolean
  closeLabel?: string
  className?: string
  ref?: Ref<HTMLDivElement>
}

export type DialogComponent = ComponentType<IDialogProps>
