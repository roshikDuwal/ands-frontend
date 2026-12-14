import { Card } from '@/components/common/card'
import { typography } from '@/components/common/typography'
import { appConfig } from '@/config/app.config'
import { COMPLIANCE_CHECK } from '@/constants/content/cta.constants'
import { ClockIcon, MailIcon, PhoneIcon, WhatsAppIcon } from '@/icons'

const { contact } = appConfig

const action =
  'flex items-center gap-3 rounded-full px-5 py-3 transition-colors active:scale-[0.98] motion-reduce:transition-none'

/** "Talk to a specialist" panel shown next to service content: the free compliance check first, then call or email. */
export function ContactCard({ topic }: { topic?: string }) {
  return (
    <Card as="section" variant="inverse" padding="lg" aria-labelledby="contact-card-title">
      <p className={`${typography.eyebrow} text-brand-mint`}>Talk to a specialist</p>
      <h2 id="contact-card-title" className={`mt-3 ${typography.h3}`}>
        {topic ? `Questions about ${topic}?` : 'Have a question?'}
      </h2>
      <p className={`mt-2 ${typography.small} text-white/65`}>{COMPLIANCE_CHECK.hint}</p>

      <ul className={`mt-6 space-y-2 ${typography.small} font-medium`}>
        <li>
          <a
            className={`${action} bg-white text-ink hover:bg-brand-mint`}
            href={COMPLIANCE_CHECK.href}
            target="_blank"
            rel="noreferrer"
          >
            <WhatsAppIcon className="size-5 shrink-0" aria-hidden />
            {COMPLIANCE_CHECK.shortLabel}
          </a>
        </li>
        <li>
          <a
            className={`${action} border border-white/15 text-white hover:border-white/40`}
            href={`tel:${contact.primaryPhone}`}
          >
            <PhoneIcon className="size-5 shrink-0" aria-hidden />
            {contact.primaryPhone}
          </a>
        </li>
        <li>
          <a
            className={`${action} border border-white/15 text-white hover:border-white/40`}
            href={`mailto:${contact.email}`}
          >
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
