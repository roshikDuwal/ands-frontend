import { Link } from '@tanstack/react-router'
import { cardStyles } from '@/components/common/card'
import { typography } from '@/components/common/typography'
import { MONTHLY_PLAN } from '@/constants/content/services.constants'
import { ArrowRightIcon, CheckIcon } from '@/icons'

interface MonthlyPlanPromoProps {
  /** Heading that links this page's one-off work to staying compliant every month */
  title: string
  lead: string
}

/**
 * Shown at the end of one-off services (registration, filings, catching up):
 * the natural next step is staying compliant every month with the monthly plan.
 */
export function MonthlyPlanPromo({ title, lead }: MonthlyPlanPromoProps) {
  return (
    <section
      aria-labelledby="monthly-plan-title"
      className={`mt-16 reveal ${cardStyles({ variant: 'muted', padding: 'xl' })}`}
    >
      <p className={`inline-flex items-center gap-2 ${typography.eyebrow} text-brand-teal`}>
        <span className="size-1.5 rounded-full bg-current" aria-hidden />
        What comes next
      </p>
      <h2 id="monthly-plan-title" className={`mt-4 ${typography.h2} text-ink`}>
        {title}
      </h2>
      <p className={`mt-2 ${typography.body} text-muted`}>{lead}</p>

      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {MONTHLY_PLAN.highlights.map((item) => (
          <li key={item} className={`flex gap-2.5 ${typography.small} text-ink`}>
            <CheckIcon className="size-5 shrink-0 text-brand-teal" aria-hidden />
            {item}
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className={`${typography.small} text-muted`}>
          Plans from <strong className="font-medium text-ink">{MONTHLY_PLAN.feeFrom}</strong>
        </p>
        <Link
          to={MONTHLY_PLAN.to}
          className={`group inline-flex items-center gap-2 ${typography.label} text-ink hover:text-brand-teal`}
        >
          See the monthly plan
          <ArrowRightIcon
            className="size-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
            aria-hidden
          />
        </Link>
      </div>
    </section>
  )
}
