import type { ReactNode } from 'react'
import { SectionHeading } from '@/components/common/typography'
import { Breadcrumbs, type Crumb } from '@/components/shared/breadcrumbs'

interface PageHeroProps {
  breadcrumbs: Crumb[]
  eyebrow?: string
  /** Wrap one phrase in <em> for the serif-italic accent */
  title: ReactNode
  lead?: ReactNode
  /** Extra content under the heading, e.g. buttons */
  children?: ReactNode
}

/**
 * The opening of every inner page: where you are (breadcrumbs, eyebrow), the page's promise (title),
 * and a short summary. Same shape on every page, so the site reads as one experience.
 */
export function PageHero({ breadcrumbs, eyebrow, title, lead, children }: PageHeroProps) {
  return (
    <section className="border-b border-line">
      <div className="page-container pt-2 pb-4 lg:pt-4 lg:pb-6">
        <Breadcrumbs items={breadcrumbs} />
        <SectionHeading
          level={1}
          align="left"
          // eyebrow={eyebrow}
          title={title}
          lead={lead}
          className="mt-4 max-w-4xl motion-safe:animate-rise lg:mt-6"
        />
        {children && (
          <div className="mt-10 motion-safe:animate-rise motion-safe:[animation-delay:120ms]">{children}</div>
        )}
      </div>
    </section>
  )
}
