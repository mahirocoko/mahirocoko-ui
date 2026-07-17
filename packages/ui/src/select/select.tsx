import { Field } from '@base-ui/react/field'
import { Select as BaseSelect } from '@base-ui/react/select'
import { Check, ChevronDown } from 'lucide-react'
import { type FocusEvent, useState } from 'react'
import {
  controlFrameVariants,
  FIELD_SLOT_VARIANTS,
  fieldDescriptionVariants,
  fieldLabelVariants,
} from '../field/variants'
import { cn } from '../shared/cn'
import type { ISelectProps, SelectComponent } from './types'
import { SELECT_SLOT_VARIANTS, selectIconVariants, selectTriggerVariants } from './variants'

const Select: SelectComponent = ({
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
}: ISelectProps) => {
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
      className={cn(FIELD_SLOT_VARIANTS.root, className)}
      data-invalid={invalid ? '' : undefined}
      data-readonly={readOnly ? '' : undefined}
      data-required={required ? '' : undefined}
    >
      <Field.Label className={fieldLabelVariants({ required, disabled })}>{label}</Field.Label>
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
          className={cn(
            selectTriggerVariants({ disabled: Boolean(disabled) }),
            controlFrameVariants({
              disabled,
              readOnly,
              invalid,
              focused: focusVisible || currentOpen,
            }),
          )}
          data-open={currentOpen ? '' : undefined}
          data-invalid={invalid ? '' : undefined}
          data-readonly={readOnly ? '' : undefined}
          data-focus-visible={focusVisible ? '' : undefined}
          aria-invalid={invalid || undefined}
          onFocus={handleFocus}
          onBlur={() => setFocusVisible(false)}
        >
          <BaseSelect.Value placeholder={placeholder} />
          <BaseSelect.Icon className={selectIconVariants({ open: currentOpen })}>
            <ChevronDown aria-hidden />
          </BaseSelect.Icon>
        </BaseSelect.Trigger>
        <BaseSelect.Positioner
          className={SELECT_SLOT_VARIANTS.positioner}
          role="region"
          aria-label="Select options"
          sideOffset={6}
          alignItemWithTrigger={false}
        >
          <BaseSelect.Popup className={SELECT_SLOT_VARIANTS.popover}>
            <BaseSelect.List className={SELECT_SLOT_VARIANTS.list}>
              {options.map((option) => (
                <BaseSelect.Item
                  key={option.value}
                  value={option.value}
                  label={option.label}
                  disabled={option.disabled}
                  className={SELECT_SLOT_VARIANTS.option}
                >
                  <span className={SELECT_SLOT_VARIANTS.optionCopy}>
                    <BaseSelect.ItemText className={SELECT_SLOT_VARIANTS.optionLabel}>
                      {option.label}
                    </BaseSelect.ItemText>
                    {option.description ? (
                      <span className={SELECT_SLOT_VARIANTS.optionDescription}>
                        {option.description}
                      </span>
                    ) : null}
                  </span>
                  <BaseSelect.ItemIndicator className={SELECT_SLOT_VARIANTS.optionIndicator}>
                    <Check aria-hidden />
                  </BaseSelect.ItemIndicator>
                </BaseSelect.Item>
              ))}
            </BaseSelect.List>
          </BaseSelect.Popup>
        </BaseSelect.Positioner>
      </BaseSelect.Root>
      {description ? (
        <Field.Description className={fieldDescriptionVariants({ disabled })}>
          {description}
        </Field.Description>
      ) : null}
      {errorMessage ? (
        <Field.Error match={invalid ? true : undefined} className={FIELD_SLOT_VARIANTS.error}>
          <span className={FIELD_SLOT_VARIANTS.errorMark} aria-hidden>
            !
          </span>
          <span>{errorMessage}</span>
        </Field.Error>
      ) : null}
    </Field.Root>
  )
}

export { Select }
