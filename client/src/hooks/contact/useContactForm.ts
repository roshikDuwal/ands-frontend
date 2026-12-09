import { useState, type ChangeEvent, type FormEvent } from 'react'
import { toast } from 'react-toastify'
import type { ContactFormValues } from '@/model/contact/contact.model'
import { sendContactMessage } from '@/services/contact/contact.service'
import { validateContactForm } from '@/validation/contact/contact.validation'

export const EMPTY_CONTACT_FORM: ContactFormValues = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
}

export function useContactForm() {
  const [values, setValues] = useState<ContactFormValues>(EMPTY_CONTACT_FORM)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const error = validateContactForm(values)
    if (error) {
      toast.error(error)
      return
    }

    setIsSubmitting(true)
    try {
      await sendContactMessage(values)
      setValues(EMPTY_CONTACT_FORM)
      toast.success('Email sent successfully')
    } catch {
      toast.error('Something went wrong. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return { values, isSubmitting, handleChange, handleSubmit }
}
