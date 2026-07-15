import { Field } from '@base-ui/react/field'
import { Input } from '@base-ui/react/input'
import { type FocusEvent, type Ref, useState } from 'react'
import { joinClasses } from './classes'
import type { TextFieldComponent, TextFieldProps } from './contracts'
import { AlertIcon } from './icons'
import { UI_CLASS_RECIPES } from './recipes'

export const TextField: TextFieldComponent = function TextField({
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
}: TextFieldProps) {
  const [focusVisible, setFocusVisible] = useState(false)
  const handleFocus = (event: FocusEvent<HTMLInputElement>) => {
    setFocusVisible(event.currentTarget.matches(':focus-visible'))
  }

  return (
    <Field.Root
      name={name}
      disabled={disabled}
      invalid={invalid}
      className={joinClasses(UI_CLASS_RECIPES.field.root, className)}
      data-invalid={invalid ? '' : undefined}
      data-readonly={readOnly ? '' : undefined}
      data-required={required ? '' : undefined}
    >
      <Field.Label className={UI_CLASS_RECIPES.field.label}>{label}</Field.Label>
      <div
        className={UI_CLASS_RECIPES.field.inputFrame}
        data-invalid={invalid ? '' : undefined}
        data-focus-visible={focusVisible ? '' : undefined}
        data-readonly={readOnly ? '' : undefined}
      >
        {leading ? <span className={UI_CLASS_RECIPES.field.leading}>{leading}</span> : null}
        <Input
          ref={ref as Ref<HTMLElement>}
          className={UI_CLASS_RECIPES.field.input}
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
        {trailing ? <span className={UI_CLASS_RECIPES.field.trailing}>{trailing}</span> : null}
      </div>
      {description ? (
        <Field.Description className={UI_CLASS_RECIPES.field.description}>
          {description}
        </Field.Description>
      ) : null}
      {errorMessage ? (
        <Field.Error match={invalid ? true : undefined} className={UI_CLASS_RECIPES.field.error}>
          <AlertIcon className="mk-field-error-icon" />
          <span>{errorMessage}</span>
        </Field.Error>
      ) : null}
    </Field.Root>
  )
}
