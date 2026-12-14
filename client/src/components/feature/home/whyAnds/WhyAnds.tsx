import { SectionHeading, typography } from '@/components/common/typography'
import { WHY_ANDS } from '@/constants/content/home.constants'

/** Promises the client hasn't confirmed yet stay off the site */
const REASONS = WHY_ANDS.filter((reason) => !reason.needsConfirmation)

/** Why choose ANDS over other consultants: one team, a known fee, plain language, deadlines tracked. */
export function WhyAnds() {
  return (
    <section className="section-y">
      <div className="page-container">
        <SectionHeading
          eyebrow="Why ANDS"
          title="One firm instead of several consultants"
          lead="We handle the whole process with IRD, OCR, SSF and the labour office, from start to finish, and keep you informed at every step."
        />

        <ul className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map(({ title, description, icon: Icon }) => (
            <li key={title} className="flex reveal gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-teal-light text-brand-teal">
                <Icon className="size-6" aria-hidden />
              </span>
              <div>
                <h3 className={`${typography.h4} text-ink`}>{title}</h3>
                <p className={`mt-1.5 ${typography.body} text-muted`}>{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
