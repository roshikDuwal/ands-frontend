import { Card } from '@/components/common/card'
import { typography } from '@/components/common/typography'
import { appConfig } from '@/config/app.config'
import { ClockIcon, MailIcon, PhoneIcon, WhatsAppIcon } from '@/icons'

const { contact } = appConfig

const action =
  'flex items-center gap-3 rounded-lg bg-white/10 px-4 py-3 text-white transition-colors hover:bg-white/20 active:scale-[0.98] motion-reduce:transition-none'

/** "Talk to a specialist" panel shown next to service content: the next step is always in reach. */
export function ContactCard({ topic }: { topic?: string }) {
  return (
    <Card as="section" variant="inverse" aria-labelledby="contact-card-title">
      <p className={`${typography.eyebrow} text-brand-teal-light`}>Talk to a specialist</p>
      <h2 id="contact-card-title" className={`mt-3 ${typography.h3}`}>
        {topic ? `Questions about ${topic}?` : 'Have a question?'}
      </h2>
      <p className={`mt-2 ${typography.small} text-white/75`}>
        Call, message or email us and we’ll talk it through with you.
      </p>

      <ul className={`mt-6 space-y-2 ${typography.small} font-medium`}>
        <li>
          <a className={action} href={`tel:${contact.primaryPhone}`}>
            <PhoneIcon className="size-5 shrink-0" aria-hidden />
            {contact.primaryPhone}
          </a>
        </li>
        <li>
          <a className={action} href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noreferrer">
            <WhatsAppIcon className="size-5 shrink-0" aria-hidden />
            Chat on WhatsApp
          </a>
        </li>
        <li>
          <a className={action} href={`mailto:${contact.email}`}>
            <MailIcon className="size-5 shrink-0" aria-hidden />
            <span className="truncate">{contact.email}</span>
          </a>
        </li>
      </ul>

      <p className={`mt-4 flex items-center gap-2 ${typography.caption} text-white/60`}>
        <ClockIcon className="size-4 shrink-0" aria-hidden />
        {contact.officeHours}
      </p>
    </Card>
  )
}
