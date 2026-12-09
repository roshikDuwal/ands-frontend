import { Button } from '@/components/common/button'
import { Input } from '@/components/common/input'
import { Textarea } from '@/components/common/textarea'
import { useContactForm } from '@/hooks/contact/useContactForm'

const FIELD = 'mx-[15px] my-2.5 w-full md:w-60'

export function ContactForm() {
  const { values, isSubmitting, handleChange, handleSubmit } = useContactForm()

  return (
    // Validation is done in JS (with toast messages) rather than by the browser
    <form noValidate onSubmit={handleSubmit} className="flex flex-wrap items-center">
      <Input
        className={FIELD}
        name="firstName"
        aria-label="First name"
        placeholder="FirstName:"
        autoComplete="given-name"
        value={values.firstName}
        onChange={handleChange}
      />
      <Input
        className={FIELD}
        name="lastName"
        aria-label="Last name"
        placeholder="LastName:"
        autoComplete="family-name"
        value={values.lastName}
        onChange={handleChange}
      />
      <Input
        className={FIELD}
        type="email"
        name="email"
        aria-label="Email"
        placeholder="Your email:"
        autoComplete="email"
        value={values.email}
        onChange={handleChange}
      />
      <Input
        className={FIELD}
        type="tel"
        inputMode="numeric"
        name="phone"
        aria-label="Phone"
        placeholder="Your phone:"
        autoComplete="tel-national"
        maxLength={10}
        value={values.phone}
        onChange={handleChange}
      />
      <Input
        className={FIELD}
        name="subject"
        aria-label="Subject"
        placeholder="Subject:"
        autoComplete="off"
        value={values.subject}
        onChange={handleChange}
      />

      <div className="w-full p-2.5">
        <Textarea
          className="w-full"
          name="message"
          aria-label="Message"
          placeholder="Message"
          rows={5}
          value={values.message}
          onChange={handleChange}
        />
      </div>

      <div className="w-full p-2.5">
        <Button type="submit" variant="accent" disabled={isSubmitting}>
          {isSubmitting ? 'Sending…' : 'Submit'}
        </Button>
      </div>
    </form>
  )
}
