import type { ReactNode } from 'react'
import { Link, type LinkProps } from '@tanstack/react-router'
import { buttonStyles } from '@/components/common/button'
import { SectionHeading } from '@/components/common/typography'

interface NextStepProps {
  title: string
  description?: ReactNode
  to: LinkProps['to']
  cta: string
}

/**
 * Closing band that sends the visitor to the next page of their journey
 * (home → services → a service → contact), so no page is a dead end.
 */
export function NextStep({ title, description, to, cta }: NextStepProps) {
  return (
    <section className="bg-brand-teal-light section-y">
      <div className="page-container flex reveal flex-col items-center">
        <SectionHeading eyebrow="Next step" title={title} lead={description} />
        <Link to={to} className={`${buttonStyles('primary')} mt-8 w-full sm:w-auto`}>
          {cta}
        </Link>
      </div>
    </section>
  )
}
