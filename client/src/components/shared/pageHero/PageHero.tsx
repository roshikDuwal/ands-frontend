import type { ReactNode } from 'react'
import { SectionHeading } from '@/components/common/typography'
import { Breadcrumbs, type Crumb } from '@/components/shared/breadcrumbs'

interface PageHeroProps {
  breadcrumbs: Crumb[]
  eyebrow?: string
  title: string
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
    <section className="border-b border-ink/10 bg-panel">
      <div className="page-container pt-6 pb-12 lg:pt-8 lg:pb-16">
        <Breadcrumbs items={breadcrumbs} />
        <SectionHeading
          level={1}
          align="left"
          eyebrow={eyebrow}
          title={title}
          lead={lead}
          className="mt-8 max-w-3xl lg:mt-12"
        />
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  )
}
