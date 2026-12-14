import { cardStyles } from '@/components/common/card'
import { SectionHeading, typography } from '@/components/common/typography'
import { ComplianceCheckButton } from '@/components/shared/complianceCheckButton'
import { AUDIENCES } from '@/constants/content/home.constants'

/** Answers "Is my business too small for a consultant?": no, and here is who we already help. */
export function WhoWeHelp() {
  return (
    <section className="section-y">
      <div className="page-container">
        <SectionHeading
          eyebrow="Who we help"
          title="No business is too small"
          lead="From a single shop to a growing company, and no question is too basic."
        />

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {AUDIENCES.map(({ title, description, icon: Icon }) => (
            <li key={title} className={`reveal ${cardStyles()}`}>
              <Icon className="size-8 text-brand-teal" aria-hidden />
              <h3 className={`mt-4 ${typography.h4} text-ink`}>{title}</h3>
              <p className={`mt-1.5 ${typography.small} text-muted`}>{description}</p>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex justify-center">
          <ComplianceCheckButton className="w-full sm:w-auto" />
        </div>
      </div>
    </section>
  )
}
