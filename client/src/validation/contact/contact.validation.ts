import type { ContactFormValues } from '@/model/contact/contact.model'

const EMAIL_PATTERN = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/
const PHONE_PATTERN = /^\d{10}$/

export type ContactField = keyof ContactFormValues
export type ContactFormErrors = Partial<Record<ContactField, string>>

/** Fields in the order they appear on the form, so the first error is the first one the visitor sees */
export const CONTACT_FIELD_ORDER: ContactField[] = [
  'firstName',
  'lastName',
  'email',
  'phone',
  'subject',
  'message',
]

/** Checks one field. Returns a message that says how to fix the problem, or undefined when it's fine. */
export function validateContactField(field: ContactField, rawValue: string): string | undefined {
  const value = rawValue.trim()

  switch (field) {
    case 'firstName':
      return value ? undefined : 'Enter your first name'
    case 'lastName':
      return value ? undefined : 'Enter your last name'
    case 'email':
      if (!value) return 'Enter your email address'
      return EMAIL_PATTERN.test(value) ? undefined : 'Enter an email address like name@example.com'
    case 'phone':
      if (!value) return 'Enter your phone number'
      return PHONE_PATTERN.test(value) ? undefined : 'Enter a 10-digit mobile number, like 98XXXXXXXX'
    case 'subject':
      return value ? undefined : 'Choose what you need help with'
    case 'message':
      return value ? undefined : 'Tell us a little about what you need'
  }
}

/** Every problem on the form, keyed by field. Empty when the form is valid. */
export function validateContactFields(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {}
  for (const field of CONTACT_FIELD_ORDER) {
    const error = validateContactField(field, values[field])
    if (error) errors[field] = error
  }
  return errors
}

/** The first problem in field order, or null when the form is valid. */
export function validateContactForm(values: ContactFormValues): string | null {
  const errors = validateContactFields(values)
  const first = CONTACT_FIELD_ORDER.find((field) => errors[field])
  return first ? (errors[first] ?? null) : null
}
