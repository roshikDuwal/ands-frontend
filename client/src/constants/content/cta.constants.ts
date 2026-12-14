import { appConfig } from '@/config/app.config'

/** Opens a WhatsApp chat with ANDS, with the message already typed in */
export const whatsappLink = (message?: string) =>
  `https://wa.me/${appConfig.contact.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ''}`

/**
 * The site's one main action: a free compliance check on WhatsApp.
 * Every "next step" on the site leads here; calling is the second choice.
 */
export const COMPLIANCE_CHECK = {
  /** Full button text, for heroes and closing sections */
  label: 'Book a Free 15-Minute Compliance Check',
  /** Short button text, for the header and small spaces */
  shortLabel: 'Free compliance check',
  /** What to send and what happens next, shown under the button */
  hint: 'Send us your company name and PAN status. We’ll tell you what’s pending.',
  href: whatsappLink(
    'Hi ANDS, I’d like a free 15-minute compliance check.\nCompany name: \nPAN status (registered / not yet): ',
  ),
} as const

/** Second choice next to the compliance check */
export const CALL_US = {
  label: `Call ${appConfig.contact.primaryPhone}`,
  href: `tel:${appConfig.contact.primaryPhone}`,
} as const
