import { COMPLIANCE_CHECK } from '@/constants/content/cta.constants'
import { WhatsAppIcon } from '@/icons'

/**
 * The compliance check, always one tap away on every page: a round WhatsApp button on phones,
 * a labelled pill on larger screens. Sits in the bottom-right corner, below the back-to-top button.
 */
export function FloatingWhatsApp() {
  return (
    <a
      href={COMPLIANCE_CHECK.href}
      target="_blank"
      rel="noreferrer"
      aria-label={`${COMPLIANCE_CHECK.label} on WhatsApp`}
      className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 flex size-14 items-center justify-center gap-2 rounded-full bg-brand-teal font-primary text-small font-semibold text-white shadow-[0_10px_28px_-8px_rgb(0_0_0/0.45)] transition-[background-color,translate] duration-200 hover:-translate-y-0.5 hover:bg-brand-teal-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-teal active:scale-95 motion-reduce:transition-none sm:right-6 sm:bottom-8 sm:size-auto sm:py-3.5 sm:pr-5 sm:pl-4"
    >
      <WhatsAppIcon className="size-7 shrink-0 sm:size-6" aria-hidden />
      <span className="hidden sm:inline" aria-hidden>
        {COMPLIANCE_CHECK.shortLabel}
      </span>
    </a>
  )
}
