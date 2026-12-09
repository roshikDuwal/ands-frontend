import type { ContactFormValues } from '@/model/contact/contact.model'

const EMAIL_PATTERN = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/
const PHONE_PATTERN = /^\d{10}$/

/**
 * Validates the contact form. Returns the first problem as a user-facing message,
 * or null when the form is valid. Checks run in the order the fields appear to the user.
 */
export function validateContactForm(values: ContactFormValues): string | null {
  const v = {
    firstName: values.firstName.trim(),
    lastName: values.lastName.trim(),
    email: values.email.trim(),
    phone: values.phone.trim(),
    subject: values.subject.trim(),
    message: values.message.trim(),
  }

  if (!v.firstName || !v.lastName) return 'Fill the Name'
  if (!v.email) return 'Enter the email'
  if (!EMAIL_PATTERN.test(v.email)) return 'Enter the valid email'
  if (!v.subject || !v.message) return 'Fill the Message'
  if (!v.phone) return 'Enter the Number'
  if (!PHONE_PATTERN.test(v.phone)) return 'Enter a valid 10-digit phone number'

  return null
}
