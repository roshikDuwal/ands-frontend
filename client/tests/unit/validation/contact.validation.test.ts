import { describe, expect, it } from 'vitest'
import type { ContactFormValues } from '@/model/contact/contact.model'
import { validateContactForm } from '@/validation/contact/contact.validation'

const valid: ContactFormValues = {
  firstName: 'Ram',
  lastName: 'Shrestha',
  email: 'ram@example.com',
  phone: '9840090620',
  subject: 'Audit',
  message: 'Please call me back.',
}

describe('validateContactForm', () => {
  it('accepts a complete form', () => {
    expect(validateContactForm(valid)).toBeNull()
  })

  it.each([
    ['firstName', '', 'Fill the Name'],
    ['lastName', '   ', 'Fill the Name'],
    ['email', '', 'Enter the email'],
    ['email', 'not-an-email', 'Enter the valid email'],
    ['email', 'ram@example', 'Enter the valid email'],
    ['subject', '', 'Fill the Message'],
    ['message', '', 'Fill the Message'],
    ['phone', '', 'Enter the Number'],
    ['phone', '98400906', 'Enter a valid 10-digit phone number'],
    ['phone', '+9779840090620', 'Enter a valid 10-digit phone number'],
    ['phone', '98400abc20', 'Enter a valid 10-digit phone number'],
  ] as const)('rejects %s = %j', (field, value, message) => {
    expect(validateContactForm({ ...valid, [field]: value })).toBe(message)
  })

  // The old regex used the /g flag, which made .test() alternate between true and false
  it('gives the same answer when called repeatedly', () => {
    const results = Array.from({ length: 4 }, () => validateContactForm(valid))
    expect(results).toEqual([null, null, null, null])
  })

  it('reports the first problem in field order', () => {
    expect(validateContactForm({ ...valid, firstName: '', email: '' })).toBe('Fill the Name')
  })
})
