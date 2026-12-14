import { SectionHeading, typography } from '@/components/common/typography'
import { WHY_ANDS } from '@/constants/content/home.constants'

/** Promises the client hasn't confirmed yet stay off the site */
const REASONS = WHY_ANDS.filter((reason) => !reason.needsConfirmation)

/**
 * Why choose ANDS over other consultants: one team, a known fee, plain language, deadlines tracked.
 * Heading on the left (it stays in view on large screens), reasons as a ruled list on the right.
 */
export function WhyAnds() {
  return (
    <section className="section-y">
      <div className="page-container grid gap-12 lg:grid-cols-12 lg:gap-16">
        <SectionHeading
          align="left"
          // eyebrow="Why ANDS"
          title={
            <>
              One firm instead of <em>several consultants.</em>
            </>
          }
          lead="We handle the whole process with IRD, OCR, SSF and the labour office, from start to finish, and keep you informed at every step."
          className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start"
        />

        <ul className="divide-y divide-line border-y border-line lg:col-span-7">
          {REASONS.map(({ title, description, icon: Icon }) => (
            <li key={title} className="flex reveal gap-5 py-7 sm:gap-6 lg:py-8">
              <Icon className="mt-0.5 size-6 shrink-0 text-brand-teal" aria-hidden />
              <div>
                <h3 className={`${typography.h3} text-ink`}>{title}</h3>
                <p className={`mt-2 max-w-xl ${typography.body} text-muted`}>{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
