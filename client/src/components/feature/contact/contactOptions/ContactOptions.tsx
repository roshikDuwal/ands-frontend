import type { IconType } from 'react-icons'
import { cardStyles } from '@/components/common/card'
import { typography } from '@/components/common/typography'
import { appConfig } from '@/config/app.config'
import { COMPLIANCE_CHECK } from '@/constants/content/cta.constants'
import { ArrowRightIcon, LocationIcon, MailIcon, PhoneIcon, WhatsAppIcon } from '@/icons'

const { contact } = appConfig

interface Option {
  icon: IconType
  title: string
  detail: string
  action: string
  href: string
  external?: boolean
}

const OPTIONS: Option[] = [
  {
    icon: WhatsAppIcon,
    title: 'Free compliance check',
    detail: 'Send your company name and PAN status on WhatsApp',
    action: 'Start on WhatsApp',
    href: COMPLIANCE_CHECK.href,
    external: true,
  },
  {
    icon: PhoneIcon,
    title: 'Call us',
    detail: contact.primaryPhone,
    action: 'Call now',
    href: `tel:${contact.primaryPhone}`,
  },
  {
    icon: MailIcon,
    title: 'Email',
    detail: contact.email,
    action: 'Write to us',
    href: `mailto:${contact.email}`,
  },
  {
    icon: LocationIcon,
    title: 'Visit',
    detail: contact.address,
    action: 'Get directions',
    href: contact.directionsUrl,
    external: true,
  },
]

/** The fastest ways to reach the firm, before the form: many visitors just want to call. */
export function ContactOptions() {
  return (
    <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-6">
      {OPTIONS.map(({ icon: Icon, title, detail, action, href, external }) => (
        <li key={title} className="reveal">
          <a
            href={href}
            {...(external && { target: '_blank', rel: 'noreferrer' })}
            className={`group flex h-full flex-col ${cardStyles({ padding: 'sm', hover: 'lift' })}`}
          >
            <span className="grid size-11 place-items-center rounded-lg border border-line text-brand-teal transition-colors group-hover:border-brand-teal group-hover:bg-brand-teal group-hover:text-white">
              <Icon className="size-6" aria-hidden />
            </span>
            <span className={`mt-4 ${typography.h4} text-ink`}>{title}</span>
            <span className={`mt-1 ${typography.small} break-words text-muted`}>{detail}</span>
            <span
              className={`mt-auto inline-flex items-center gap-1.5 pt-4 ${typography.label} text-ink group-hover:text-brand-teal`}
            >
              {action}
              <ArrowRightIcon
                className="size-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
                aria-hidden
              />
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}
