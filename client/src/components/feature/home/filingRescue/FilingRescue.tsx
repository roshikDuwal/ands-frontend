import { buttonStyles } from '@/components/common/button'
import { typography } from '@/components/common/typography'
import { CALL_US, COMPLIANCE_CHECK } from '@/constants/content/cta.constants'
import { FILING_RESCUE } from '@/constants/content/home.constants'
import { CheckIcon, LockIcon, WhatsAppIcon } from '@/icons'

/**
 * Straight after the hero, for visitors held back by late filings or messy records:
 * name the problem, promise confidentiality, and offer the same free check.
 */
export function FilingRescue() {
  return (
    <section className="pb-16 lg:pb-24" aria-labelledby="filing-rescue-title">
      <div className="page-container">
        <div className="grid reveal gap-10 rounded-2xl bg-brand-teal-dark p-6 text-white sm:p-10 lg:grid-cols-2 lg:gap-16 lg:p-14">
          <div>
            <p className={`flex items-center gap-2 ${typography.eyebrow} text-brand-teal-light`}>
              <LockIcon className="size-4" aria-hidden />
              {FILING_RESCUE.eyebrow}
            </p>
            <h2 id="filing-rescue-title" className={`mt-3 ${typography.h2} text-balance text-white`}>
              {FILING_RESCUE.title}
            </h2>
            <p className={`mt-4 ${typography.lead} text-white/80`}>{FILING_RESCUE.lead}</p>
          </div>

          <div className="flex flex-col justify-center">
            <p className={`${typography.label} text-brand-teal-light`}>We regularly help with</p>
            <ul className="mt-4 space-y-3">
              {FILING_RESCUE.problems.map((problem) => (
                <li key={problem} className={`flex gap-3 ${typography.body} text-white`}>
                  <CheckIcon className="mt-0.5 size-6 shrink-0 text-brand-teal-light" aria-hidden />
                  {problem}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={COMPLIANCE_CHECK.href}
                target="_blank"
                rel="noreferrer"
                className={buttonStyles('inverse')}
              >
                <WhatsAppIcon className="size-5 shrink-0" aria-hidden />
                Get a free, confidential check
                <span className="sr-only">(opens WhatsApp)</span>
              </a>
              <a href={CALL_US.href} className={buttonStyles('inverseOutline')}>
                {CALL_US.label}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
