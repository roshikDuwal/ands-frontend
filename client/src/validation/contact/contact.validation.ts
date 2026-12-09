import { z } from 'zod'
import type { ContactFormValues } from '@/model/contact/contact.model'

const EMAIL_PATTERN = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/
const PHONE_PATTERN = /^\d{10}$/


const required = (message: string) => z.string().trim().min(1, { message, abort: true })

export const contactSchema = z.object({
  firstName: required('Enter your first name'),
  lastName: required('Enter your last name'),
  email: required('Enter your email address').regex(EMAIL_PATTERN, {
    message: 'Enter an email address like name@example.com',
  }),
  phone: required('Enter your phone number').regex(PHONE_PATTERN, {
    message: 'Enter a 10-digit mobile number, like 98XXXXXXXX',
  }),
  subject: required('Choose what you need help with'),
  message: required('Tell us a little about what you need'),
}) satisfies z.ZodType<ContactFormValues>

export type ContactField = keyof ContactFormValues
export type ContactFormErrors = Partial<Record<ContactField, string>>

export const CONTACT_FIELD_ORDER: ContactField[] = [
  'firstName',
  'lastName',
  'email',
  'phone',
  'subject',
  'message',
]


export function validateContactField(field: ContactField, value: string): string | undefined {
  const result = contactSchema.shape[field].safeParse(value)
  return result.success ? undefined : result.error.issues[0]?.message
}


export function validateContactFields(values: ContactFormValues): ContactFormErrors {
  const result = contactSchema.safeParse(values)
  if (result.success) return {}

  const errors: ContactFormErrors = {}
  for (const issue of result.error.issues) {
    const field = issue.path[0] as ContactField
    errors[field] ??= issue.message
  }
  return errors
}


export function validateContactForm(values: ContactFormValues): string | null {
  const errors = validateContactFields(values)
  const first = CONTACT_FIELD_ORDER.find((field) => errors[field])
  return first ? (errors[first] ?? null) : null
}
