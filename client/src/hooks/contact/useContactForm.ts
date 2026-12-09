import { useState, type ChangeEvent, type FocusEvent, type FormEvent } from 'react'
import type { ContactFormValues } from '@/model/contact/contact.model'
import { sendContactMessage } from '@/services/contact/contact.service'
import {
  CONTACT_FIELD_ORDER,
  validateContactField,
  validateContactFields,
  type ContactField,
  type ContactFormErrors,
} from '@/validation/contact/contact.validation'

export const EMPTY_CONTACT_FORM: ContactFormValues = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
}

export type ContactFormStatus = 'idle' | 'submitting' | 'success' | 'error'

type FieldElement = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement

/**
 * Contact form state with inline validation:
 * a field is checked when the visitor leaves it, and re-checked as they type once it has shown an error,
 * so messages never appear while someone is still typing for the first time.
 */
export function useContactForm() {
  const [values, setValues] = useState<ContactFormValues>(EMPTY_CONTACT_FORM)
  const [errors, setErrors] = useState<ContactFormErrors>({})
  const [status, setStatus] = useState<ContactFormStatus>('idle')
  /** Values that were sent, for the thank-you message */
  const [sent, setSent] = useState<ContactFormValues | null>(null)

  const setFieldError = (field: ContactField, value: string) =>
    setErrors((current) => ({ ...current, [field]: validateContactField(field, value) }))

  const handleChange = (event: ChangeEvent<FieldElement>) => {
    const field = event.target.name as ContactField
    const { value } = event.target
    setValues((current) => ({ ...current, [field]: value }))
    if (errors[field]) setFieldError(field, value)
    if (status === 'error') setStatus('idle')
  }

  const handleBlur = (event: FocusEvent<FieldElement>) => {
    const field = event.target.name as ContactField
    // Leaving an untouched empty field is not an error yet
    if (event.target.value || errors[field]) setFieldError(field, event.target.value)
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const nextErrors = validateContactFields(values)
    setErrors(nextErrors)
    const firstInvalid = CONTACT_FIELD_ORDER.find((field) => nextErrors[field])
    if (firstInvalid) {
      // Take the visitor straight to the first field that needs attention
      const element = event.currentTarget.elements.namedItem(firstInvalid)
      if (element instanceof HTMLElement) element.focus()
      return
    }

    setStatus('submitting')
    try {
      await sendContactMessage(values)
      setSent(values)
      setValues(EMPTY_CONTACT_FORM)
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  const reset = () => {
    setErrors({})
    setSent(null)
    setStatus('idle')
  }

  return { values, errors, status, sent, handleChange, handleBlur, handleSubmit, reset }
}
