import { Field } from '@base-ui/react/field'
import { Input } from '@base-ui/react/input'
import { CircleAlert } from 'lucide-react'
import { type FocusEvent, type Ref, useState } from 'react'
import {
  controlFrameVariants,
  FIELD_SLOT_VARIANTS,
  fieldDescriptionVariants,
  fieldLabelVariants,
} from '../field/variants'
import { cn } from '../shared/cn'
import type { ITextFieldProps, TextFieldComponent } from './types'
import { TEXT_FIELD_SLOT_VARIANTS } from './variants'

const TextField: TextFieldComponent = ({
  label,
  description,
  errorMessage,
  leading,
  trailing,
  name,
  form,
  type,
  value,
  defaultValue,
  onValueChange,
  placeholder,
  autoComplete,
  inputMode,
  required,
  disabled,
  readOnly,
  invalid,
  className,
  ref,
}: ITextFieldProps) => {
  const [focusVisible, setFocusVisible] = useState(false)
  const handleFocus = (event: FocusEvent<HTMLInputElement>) => {
    setFocusVisible(event.currentTarget.matches(':focus-visible'))
  }

  return (
    <Field.Root
      name={name}
      disabled={disabled}
      invalid={invalid}
      className={cn(FIELD_SLOT_VARIANTS.root, className)}
      data-invalid={invalid ? '' : undefined}
      data-readonly={readOnly ? '' : undefined}
      data-required={required ? '' : undefined}
    >
      <Field.Label className={fieldLabelVariants({ required, disabled })}>{label}</Field.Label>
      <div
        className={cn(
          TEXT_FIELD_SLOT_VARIANTS.inputFrame,
          controlFrameVariants({
            disabled,
            readOnly,
            invalid,
            focused: focusVisible,
          }),
        )}
        data-invalid={invalid ? '' : undefined}
        data-focus-visible={focusVisible ? '' : undefined}
        data-readonly={readOnly ? '' : undefined}
      >
        {leading ? <span className={TEXT_FIELD_SLOT_VARIANTS.leading}>{leading}</span> : null}
        <Input
          ref={ref as Ref<HTMLElement>}
          className={TEXT_FIELD_SLOT_VARIANTS.input}
          form={form}
          type={type}
          value={value}
          defaultValue={defaultValue}
          onValueChange={(nextValue) => onValueChange?.(nextValue)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          inputMode={inputMode}
          required={required}
          disabled={disabled}
          readOnly={readOnly}
          aria-invalid={invalid || undefined}
          onFocus={handleFocus}
          onBlur={() => setFocusVisible(false)}
        />
        {trailing ? <span className={TEXT_FIELD_SLOT_VARIANTS.trailing}>{trailing}</span> : null}
      </div>
      {description ? (
        <Field.Description className={fieldDescriptionVariants({ disabled })}>
          {description}
        </Field.Description>
      ) : null}
      {errorMessage ? (
        <Field.Error match={invalid ? true : undefined} className={FIELD_SLOT_VARIANTS.error}>
          <CircleAlert aria-hidden className={FIELD_SLOT_VARIANTS.errorIcon} />
          <span>{errorMessage}</span>
        </Field.Error>
      ) : null}
    </Field.Root>
  )
}

export { TextField }
