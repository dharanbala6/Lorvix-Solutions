import { useState, type FormEvent } from 'react'

type Field = HTMLInputElement | HTMLTextAreaElement

export function useFieldErrors() {
  const [errors, setErrors] = useState<Record<string, string>>({})
  function check(event: FormEvent<Field>) {
    const field = event.currentTarget
    const missing = field.required && !field.value.trim()
    const message = missing
      ? 'Please fill in this field.'
      : !field.validity.valid
        ? field.type === 'email'
          ? 'Enter an email such as name@company.com.'
          : field.validationMessage
        : ''
    setErrors((previous) => ({ ...previous, [field.name]: message }))
  }

  function validation(name: string, prefix: string) {
    return {
      'aria-invalid': Boolean(errors[name]),
      'aria-describedby': errors[name] ? prefix + '-' + name + '-error' : undefined,
      onBlur: check,
      onInvalid: check,
      onInput: errors[name] || name === 'email' ? check : undefined,
    }
  }
  return { validation, errors }
}
