import { Collapsible as BaseCollapsible } from '@base-ui/react/collapsible'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { cn } from '../shared/cn'
import type { CollapsibleComponent, ICollapsibleProps } from './types'
import { COLLAPSIBLE_VARIANTS } from './variants'

const Collapsible: CollapsibleComponent = ({
  trigger,
  children,
  open,
  defaultOpen = false,
  onOpenChange,
  disabled,
  discoverable,
  className,
  ref,
}: ICollapsibleProps) => {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen)
  const currentOpen = open ?? uncontrolledOpen
  const openDataAttribute = currentOpen ? '' : undefined
  const disabledDataAttribute = disabled ? '' : undefined

  return (
    <BaseCollapsible.Root
      ref={ref}
      open={open}
      defaultOpen={defaultOpen}
      disabled={disabled}
      className={cn(COLLAPSIBLE_VARIANTS.root, className)}
      data-open={openDataAttribute}
      data-disabled={disabledDataAttribute}
      onOpenChange={(nextOpen) => {
        if (open === undefined) setUncontrolledOpen(nextOpen)
        onOpenChange?.(nextOpen)
      }}
    >
      <BaseCollapsible.Trigger
        className={COLLAPSIBLE_VARIANTS.trigger}
        data-open={openDataAttribute}
        data-disabled={disabledDataAttribute}
      >
        <span className={COLLAPSIBLE_VARIANTS.label}>{trigger}</span>
        <span className={COLLAPSIBLE_VARIANTS.indicator} data-open={openDataAttribute} aria-hidden>
          <ChevronDown />
        </span>
      </BaseCollapsible.Trigger>
      <BaseCollapsible.Panel
        className={COLLAPSIBLE_VARIANTS.panel}
        hiddenUntilFound={discoverable}
        data-open={openDataAttribute}
        data-disabled={disabledDataAttribute}
      >
        <div>{children}</div>
      </BaseCollapsible.Panel>
    </BaseCollapsible.Root>
  )
}

export { Collapsible }
