import { Button as BaseButton } from '@base-ui/react/button'
import type { ComponentPropsWithoutRef, Ref } from 'react'
import { joinClasses } from './classes'
import type { ButtonComponent, ButtonProps } from './contracts'
import { SpinnerIcon } from './icons'
import { UI_CLASS_RECIPES } from './recipes'

type PrimitiveButtonProps = ComponentPropsWithoutRef<typeof BaseButton>
type InternalButtonProps = ButtonProps &
  Omit<PrimitiveButtonProps, keyof ButtonProps | 'children' | 'className' | 'ref'>
type PrimitiveFocusEvent = Parameters<NonNullable<PrimitiveButtonProps['onFocus']>>[0]

function ButtonImplementation({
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
}: InternalButtonProps) {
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
      className={joinClasses(
        UI_CLASS_RECIPES.button.root,
        UI_CLASS_RECIPES.button.color[color],
        UI_CLASS_RECIPES.button.variant[variant],
        UI_CLASS_RECIPES.button.size[size],
        className,
      )}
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
          <SpinnerIcon className="mk-button-spinner" />
          <span className="mk-button-label">{pendingLabel}</span>
        </>
      ) : (
        <>
          {leading ? <span className="mk-button-leading">{leading}</span> : null}
          <span className="mk-button-label">{children}</span>
          {trailing ? <span className="mk-button-trailing">{trailing}</span> : null}
        </>
      )}
    </BaseButton>
  )
}

export const Button = ButtonImplementation as ButtonComponent
