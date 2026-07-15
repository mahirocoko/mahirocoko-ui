import { Field } from '@base-ui/react/field'
import { Select as BaseSelect } from '@base-ui/react/select'
import { type FocusEvent, useState } from 'react'
import { joinClasses } from './classes'
import type { SelectComponent, SelectProps } from './contracts'
import { CheckIcon, ChevronDownIcon } from './icons'
import { UI_CLASS_RECIPES } from './recipes'

export const Select: SelectComponent = function Select({
  options,
  label,
  description,
  errorMessage,
  placeholder,
  name,
  form,
  value,
  defaultValue,
  onValueChange,
  open,
  defaultOpen = false,
  onOpenChange,
  required,
  disabled,
  readOnly,
  invalid,
  className,
  ref,
}: SelectProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen)
  const [focusVisible, setFocusVisible] = useState(false)
  const currentOpen = open ?? uncontrolledOpen
  const items = options.map((option) => ({ label: option.label, value: option.value }))

  const handleFocus = (event: FocusEvent<HTMLButtonElement>) => {
    setFocusVisible(event.currentTarget.matches(':focus-visible'))
  }

  return (
    <Field.Root
      disabled={disabled}
      invalid={invalid}
      className={joinClasses(UI_CLASS_RECIPES.field.root, className)}
      data-invalid={invalid ? '' : undefined}
      data-readonly={readOnly ? '' : undefined}
      data-required={required ? '' : undefined}
    >
      <Field.Label className={UI_CLASS_RECIPES.field.label}>{label}</Field.Label>
      <BaseSelect.Root
        items={items}
        name={name}
        form={form}
        value={value}
        defaultValue={defaultValue}
        onValueChange={(nextValue) => {
          if (nextValue !== null) onValueChange?.(nextValue)
        }}
        open={open}
        defaultOpen={defaultOpen}
        onOpenChange={(nextOpen) => {
          if (open === undefined) setUncontrolledOpen(nextOpen)
          onOpenChange?.(nextOpen)
        }}
        required={required}
        disabled={disabled}
        readOnly={readOnly}
        modal={false}
      >
        <BaseSelect.Trigger
          ref={ref}
          className={UI_CLASS_RECIPES.select.trigger}
          data-open={currentOpen ? '' : undefined}
          data-invalid={invalid ? '' : undefined}
          data-readonly={readOnly ? '' : undefined}
          data-focus-visible={focusVisible ? '' : undefined}
          aria-invalid={invalid || undefined}
          onFocus={handleFocus}
          onBlur={() => setFocusVisible(false)}
        >
          <BaseSelect.Value placeholder={placeholder} />
          <BaseSelect.Icon className="mk-select-icon">
            <ChevronDownIcon />
          </BaseSelect.Icon>
        </BaseSelect.Trigger>
        <BaseSelect.Positioner
          className="mk-select-positioner"
          role="region"
          aria-label="Select options"
          sideOffset={6}
          alignItemWithTrigger={false}
        >
          <BaseSelect.Popup className={UI_CLASS_RECIPES.select.popover}>
            <BaseSelect.List className={UI_CLASS_RECIPES.select.list}>
              {options.map((option) => (
                <BaseSelect.Item
                  key={option.value}
                  value={option.value}
                  label={option.label}
                  disabled={option.disabled}
                  className={UI_CLASS_RECIPES.select.option}
                >
                  <span className="mk-select-option-copy">
                    <BaseSelect.ItemText className="mk-select-option-label">
                      {option.label}
                    </BaseSelect.ItemText>
                    {option.description ? (
                      <span className="mk-select-option-description">{option.description}</span>
                    ) : null}
                  </span>
                  <BaseSelect.ItemIndicator className="mk-select-option-indicator">
                    <CheckIcon />
                  </BaseSelect.ItemIndicator>
                </BaseSelect.Item>
              ))}
            </BaseSelect.List>
          </BaseSelect.Popup>
        </BaseSelect.Positioner>
      </BaseSelect.Root>
      {description ? (
        <Field.Description className={UI_CLASS_RECIPES.field.description}>
          {description}
        </Field.Description>
      ) : null}
      {errorMessage ? (
        <Field.Error match={invalid ? true : undefined} className={UI_CLASS_RECIPES.field.error}>
          <span className="mk-field-error-mark" aria-hidden>
            !
          </span>
          <span>{errorMessage}</span>
        </Field.Error>
      ) : null}
    </Field.Root>
  )
}
