import { cardStyles } from '@/components/common/card'
import { SectionHeading, typography } from '@/components/common/typography'
import { MYTHS } from '@/constants/content/home.constants'
import { CheckIcon, CrossIcon } from '@/icons'

/** Common beliefs that keep people from getting help, each answered in one line. */
export function Myths() {
  return (
    <section className="bg-panel section-y">
      <div className="page-container">
        <SectionHeading
          eyebrow="Common myths"
          title="What people think, and what’s true"
          lead="These beliefs often lead to missed deadlines and fines. Here’s what actually applies."
        />

        <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:gap-6">
          {MYTHS.map(({ myth, fact }) => (
            <li key={myth} className={`reveal ${cardStyles({ padding: 'lg' })}`}>
              <p className={`flex gap-3 ${typography.body} text-muted`}>
                <CrossIcon className="mt-0.5 size-6 shrink-0 text-muted" aria-hidden />
                <span>
                  <span className="sr-only">Myth: </span>“{myth}”
                </span>
              </p>
              <p
                className={`mt-4 flex gap-3 border-t border-ink/10 pt-4 ${typography.body} font-medium text-ink`}
              >
                <CheckIcon className="mt-0.5 size-6 shrink-0 text-brand-teal" aria-hidden />
                <span>
                  <span className="sr-only">In fact: </span>
                  {fact}
                </span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
