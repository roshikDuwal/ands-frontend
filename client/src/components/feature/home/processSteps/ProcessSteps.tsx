import { SectionHeading, typography } from '@/components/common/typography'
import { PROCESS_STEPS } from '@/constants/content/home.constants'

/**
 * "How we work" as a numbered sequence: the "in order" idea made visible.
 * Phones: a vertical timeline. Large screens: four columns joined by a line.
 */
export function ProcessSteps() {
  return (
    <section className="bg-brand-teal-dark section-y text-white">
      <div className="page-container">
        <SectionHeading
          tone="inverse"
          align="left"
          // eyebrow="How we work"
          title={
            <>
              From your first message to <em>every deadline met.</em>
            </>
          }
          className="max-w-2xl"
        />

        <ol className="mt-14 grid gap-0 lg:mt-20 lg:grid-cols-4 lg:gap-8">
          {PROCESS_STEPS.map((step, index) => (
            <li
              key={step.title}
              className="relative reveal border-l border-white/20 pb-10 pl-8 last:pb-0 lg:border-t lg:border-l-0 lg:pt-8 lg:pb-0 lg:pl-0"
            >
              {/* Marker sits on the line: left edge on phones, top edge on large screens */}
              <span
                className="absolute top-0 -left-[5px] size-2.5 rounded-full bg-brand-mint lg:-top-[5px] lg:left-0"
                aria-hidden
              />
              <p className={`font-serif text-h1 text-brand-mint italic tabular-nums`} aria-hidden>
                {String(index + 1).padStart(2, '0')}
              </p>
              <h3 className={`mt-3 ${typography.h3} text-white`}>
                <span className="sr-only">Step {index + 1}: </span>
                {step.title}
              </h3>
              <p className={`mt-2 max-w-xs ${typography.body} text-white/65`}>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
