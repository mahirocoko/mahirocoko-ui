import type { VariantProps } from 'class-variance-authority'
import type { ComponentType, ReactNode, Ref } from 'react'
import type { buttonVariants } from './variants'

type ButtonVariantProps = {
  [Key in keyof VariantProps<typeof buttonVariants>]: Exclude<
    VariantProps<typeof buttonVariants>[Key],
    null
  >
}

export type ButtonColor = NonNullable<ButtonVariantProps['color']>
export type ButtonVariant = NonNullable<ButtonVariantProps['variant']>
export type ButtonSize = NonNullable<ButtonVariantProps['size']>

export interface IButtonProps extends ButtonVariantProps {
  children: ReactNode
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

export type ButtonComponent = ComponentType<IButtonProps>
