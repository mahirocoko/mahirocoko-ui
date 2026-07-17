import { Button as BaseButton } from '@base-ui/react/button'
import { LoaderCircle } from 'lucide-react'
import type { ComponentPropsWithoutRef, Ref } from 'react'
import { cn } from '../shared/cn'
import type { ButtonComponent, IButtonProps } from './types'
import { BUTTON_SLOT_VARIANTS, buttonVariants } from './variants'

type PrimitiveButtonProps = ComponentPropsWithoutRef<typeof BaseButton>
type InternalButtonProps = IButtonProps &
  Omit<PrimitiveButtonProps, keyof IButtonProps | 'children' | 'className' | 'ref'>
type PrimitiveFocusEvent = Parameters<NonNullable<PrimitiveButtonProps['onFocus']>>[0]

const ButtonImplementation = ({
  children,
  color = 'neutral',
  variant = 'outlined',
  size = 'md',
  pending = false,
  pendingLabel = 'Pending',
  disabled = false,
  type = 'button',
  name,
  value,
  form,
  leading,
  trailing,
  className,
  ref,
  onClick,
  ...primitiveProps
}: InternalButtonProps) => {
  const primitiveOnFocus = primitiveProps.onFocus
  const primitiveOnBlur = primitiveProps.onBlur
  const mergedOnClick = onClick as ((event: unknown) => void) | undefined
  const handleFocus = (event: PrimitiveFocusEvent) => {
    if (event.currentTarget.matches(':focus-visible')) {
      event.currentTarget.setAttribute('data-focus-visible', '')
    }
    primitiveOnFocus?.(event)
  }

  const handleBlur = (event: PrimitiveFocusEvent) => {
    event.currentTarget.removeAttribute('data-focus-visible')
    primitiveOnBlur?.(event)
  }

  return (
    <BaseButton
      {...primitiveProps}
      ref={ref as Ref<HTMLElement>}
      type={type}
      name={name}
      value={value}
      form={form}
      disabled={disabled}
      aria-disabled={pending || primitiveProps['aria-disabled'] || undefined}
      aria-busy={pending || undefined}
      data-pending={pending ? '' : undefined}
      data-color={color}
      data-size={size}
      data-variant={variant}
      className={cn(buttonVariants({ color, variant, size }), className)}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onClick={(event) => {
        if (pending) {
          event.preventDefault()
          return
        }
        if (!event.defaultPrevented) {
          mergedOnClick?.(event)
        }
      }}
    >
      {pending ? (
        <>
          <LoaderCircle aria-hidden className={BUTTON_SLOT_VARIANTS.spinner} />
          <span className={BUTTON_SLOT_VARIANTS.label}>{pendingLabel}</span>
        </>
      ) : (
        <>
          {leading ? <span className={BUTTON_SLOT_VARIANTS.leading}>{leading}</span> : null}
          <span className={BUTTON_SLOT_VARIANTS.label}>{children}</span>
          {trailing ? <span className={BUTTON_SLOT_VARIANTS.trailing}>{trailing}</span> : null}
        </>
      )}
    </BaseButton>
  )
}

const Button = ButtonImplementation as ButtonComponent

export { Button }
