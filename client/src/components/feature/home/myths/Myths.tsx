import { SectionHeading, typography } from '@/components/common/typography'
import { MYTHS } from '@/constants/content/home.constants'

/**
 * Common beliefs that keep people from getting help, as a short FAQ: each myth opens to the fact.
 * Native <details>, so it works without JavaScript and with the keyboard.
 */
export function Myths() {
  return (
    <section className="section-y">
      <div className="page-container grid gap-12 lg:grid-cols-12 lg:gap-16">
        <SectionHeading
          align="left"
          // eyebrow="Common questions"
          title={
            <>
              What people think, <em>and what’s true.</em>
            </>
          }
          lead="These beliefs often lead to missed deadlines and fines. Here’s what actually applies."
          className="lg:col-span-5"
        />

        <ul className="divide-y divide-line border-y border-line lg:col-span-7">
          {MYTHS.map(({ myth, fact }, index) => (
            <li key={myth} className="reveal">
              <details className="group" open={index === 0}>
                <summary
                  className={`flex cursor-pointer list-none items-start justify-between gap-6 py-6 ${typography.h4} text-ink transition-colors hover:text-brand-teal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-teal [&::-webkit-details-marker]:hidden`}
                >
                  <span>
                    <span className="sr-only">Myth: </span>“{myth}”
                  </span>
                  {/* Plus that turns into a cross when open */}
                  <span
                    className="relative mt-1 size-4 shrink-0 transition-transform duration-300 ease-out-soft group-open:rotate-45 motion-reduce:transition-none"
                    aria-hidden
                  >
                    <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-current" />
                    <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-current" />
                  </span>
                </summary>
                <p className={`max-w-xl pb-6 ${typography.body} text-muted`}>
                  <span className="sr-only">In fact: </span>
                  {fact}
                </p>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
