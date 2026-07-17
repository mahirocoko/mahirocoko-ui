import { Tabs as BaseTabs } from '@base-ui/react/tabs'
import { useEffect, useState } from 'react'
import { cn } from '../shared/cn'
import type { ITabItem, ITabsProps, TabsComponent } from './types'
import { tabsListVariants, tabsPanelVariants, tabsRootVariants, tabsTabVariants } from './variants'

const getFallbackValue = (items: readonly ITabItem[]) => items.find((item) => !item.disabled)?.value

const normalizeValue = (candidate: string | undefined, items: readonly ITabItem[]) => {
  const matchingItem = items.find((item) => item.value === candidate)
  return matchingItem && !matchingItem.disabled ? matchingItem.value : getFallbackValue(items)
}

const TabsImplementation = ({
  items,
  label,
  value,
  defaultValue,
  onValueChange,
  orientation = 'horizontal',
  className,
  ref,
}: ITabsProps) => {
  const controlled = value !== undefined
  const [uncontrolledValue, setUncontrolledValue] = useState(() =>
    normalizeValue(defaultValue, items),
  )
  const normalizedUncontrolledValue = normalizeValue(uncontrolledValue, items)
  const selectedValue = controlled ? normalizeValue(value, items) : normalizedUncontrolledValue

  useEffect(() => {
    if (controlled || uncontrolledValue === normalizedUncontrolledValue) return

    setUncontrolledValue(normalizedUncontrolledValue)
    if (normalizedUncontrolledValue !== undefined) {
      onValueChange?.(normalizedUncontrolledValue)
    }
  }, [controlled, normalizedUncontrolledValue, onValueChange, uncontrolledValue])

  return (
    <BaseTabs.Root
      ref={ref}
      value={selectedValue ?? null}
      orientation={orientation}
      className={cn(tabsRootVariants({ orientation }), className)}
      data-orientation={orientation}
      onValueChange={(nextValue) => {
        if (typeof nextValue !== 'string') return

        const normalizedNextValue = normalizeValue(nextValue, items)
        if (normalizedNextValue !== nextValue) return

        if (!controlled) setUncontrolledValue(nextValue)
        onValueChange?.(nextValue)
      }}
    >
      <BaseTabs.List
        aria-label={label}
        activateOnFocus
        className={tabsListVariants({ orientation })}
        data-orientation={orientation}
      >
        {items.map((item) => {
          const selected = item.value === selectedValue

          return (
            <BaseTabs.Tab
              key={item.value}
              value={item.value}
              disabled={item.disabled}
              className={tabsTabVariants({ orientation, selected })}
              data-selected={selected ? '' : undefined}
              data-disabled={item.disabled ? '' : undefined}
              data-orientation={orientation}
            >
              {item.label}
            </BaseTabs.Tab>
          )
        })}
      </BaseTabs.List>
      {items.map((item) => {
        const selected = item.value === selectedValue

        return (
          <BaseTabs.Panel
            key={item.value}
            value={item.value}
            keepMounted={false}
            className={tabsPanelVariants({ orientation })}
            data-selected={selected ? '' : undefined}
            data-orientation={orientation}
          >
            {item.content}
          </BaseTabs.Panel>
        )
      })}
    </BaseTabs.Root>
  )
}

const Tabs = TabsImplementation as TabsComponent

export { Tabs }
