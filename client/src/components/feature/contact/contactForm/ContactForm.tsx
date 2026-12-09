import { useEffect, useRef } from 'react'
import { Button } from '@/components/common/button'
import { Card } from '@/components/common/card'
import { FormField } from '@/components/common/formField'
import { Input } from '@/components/common/input'
import { Select } from '@/components/common/select'
import { Textarea } from '@/components/common/textarea'
import { typography } from '@/components/common/typography'
import { appConfig } from '@/config/app.config'
import { SERVICES_NAV } from '@/constants/navigation.constants'
import { useContactForm } from '@/hooks/contact/useContactForm'
import { CheckIcon } from '@/icons'

/** "What can we help with?" choices: the service categories, plus tax and a catch-all */
const TOPICS = [...SERVICES_NAV.map((category) => category.label), 'Taxation', 'Something else']

export function ContactForm() {
  const { values, errors, status, sent, handleChange, handleBlur, handleSubmit, reset } = useContactForm()
  const successRef = useRef<HTMLHeadingElement>(null)

  // Move focus to the confirmation so screen reader and keyboard users know the message was sent
  useEffect(() => {
    if (status === 'success') successRef.current?.focus()
  }, [status])

  if (status === 'success' && sent) {
    return (
      <Card variant="tinted" padding="lg" className="animate-fade-in motion-reduce:animate-none">
        <span className="grid size-14 place-items-center rounded-full bg-brand-teal text-white">
          <CheckIcon className="size-8" aria-hidden />
        </span>
        <h3 ref={successRef} tabIndex={-1} className={`mt-5 ${typography.h3} text-ink outline-none`}>
          Thanks, {sent.firstName.trim()}. Your message is on its way.
        </h3>
        <p className={`mt-2 ${typography.body} text-muted`}>
          We’ll reply to <span className="font-medium text-ink">{sent.email.trim()}</span>. Need us sooner?
          Call{' '}
          <a
            className="font-medium text-brand-teal hover:underline"
            href={`tel:${appConfig.contact.primaryPhone}`}
          >
            {appConfig.contact.primaryPhone}
          </a>
          .
        </p>
        <Button variant="secondary" className="mt-6" onClick={reset}>
          Send another message
        </Button>
      </Card>
    )
  }

  const field = { onChange: handleChange, onBlur: handleBlur }
  const isSubmitting = status === 'submitting'

  return (
    // The browser's own validation bubbles are replaced by messages under each field
    <form noValidate onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
      <FormField id="contact-first-name" label="First name" error={errors.firstName}>
        {(a11y) => (
          <Input {...a11y} {...field} name="firstName" autoComplete="given-name" value={values.firstName} />
        )}
      </FormField>

      <FormField id="contact-last-name" label="Last name" error={errors.lastName}>
        {(a11y) => (
          <Input {...a11y} {...field} name="lastName" autoComplete="family-name" value={values.lastName} />
        )}
      </FormField>

      <FormField id="contact-email" label="Email" error={errors.email}>
        {(a11y) => (
          <Input
            {...a11y}
            {...field}
            type="email"
            name="email"
            autoComplete="email"
            placeholder="name@example.com"
            value={values.email}
          />
        )}
      </FormField>

      <FormField id="contact-phone" label="Mobile number" error={errors.phone}>
        {(a11y) => (
          <Input
            {...a11y}
            {...field}
            type="tel"
            inputMode="numeric"
            name="phone"
            autoComplete="tel-national"
            maxLength={10}
            placeholder="98XXXXXXXX"
            value={values.phone}
          />
        )}
      </FormField>

      <FormField
        id="contact-subject"
        label="What can we help with?"
        error={errors.subject}
        className="sm:col-span-2"
      >
        {(a11y) => (
          <Select {...a11y} {...field} name="subject" value={values.subject}>
            <option value="" disabled>
              Choose a topic
            </option>
            {TOPICS.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </Select>
        )}
      </FormField>

      <FormField
        id="contact-message"
        label="Your message"
        hint="A few lines about your business and what you need is plenty."
        error={errors.message}
        className="sm:col-span-2"
      >
        {(a11y) => <Textarea {...a11y} {...field} name="message" rows={5} value={values.message} />}
      </FormField>

      {status === 'error' && (
        <p
          role="alert"
          className={`rounded-lg bg-danger/5 p-4 ${typography.small} text-danger sm:col-span-2`}
        >
          Your message couldn’t be sent. Please try again, or call us on{' '}
          <a className="font-semibold underline" href={`tel:${appConfig.contact.primaryPhone}`}>
            {appConfig.contact.primaryPhone}
          </a>
          .
        </p>
      )}

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className={`${typography.caption} text-muted`}>
          All fields are required. We only use your details to reply to you.
        </p>
        <Button type="submit" variant="primary" disabled={isSubmitting}>
          {isSubmitting && (
            <span
              className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white motion-reduce:animate-none"
              aria-hidden
            />
          )}
          {isSubmitting ? 'Sending…' : 'Send message'}
        </Button>
      </div>
    </form>
  )
}
