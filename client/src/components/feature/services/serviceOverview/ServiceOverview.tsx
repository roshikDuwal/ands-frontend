import type { ReactNode } from 'react'
import { typography } from '@/components/common/typography'
import type { ServiceSummary } from '@/model/services/service.model'
import { ServiceArticle } from '../serviceArticle'
import { ServiceList } from '../serviceList'

interface ServiceOverviewProps {
  title: string
  /** Shown above the title; defaults to "Our services" */
  eyebrow?: string
  /** Introductory copy shown under the title */
  children?: ReactNode
  services: ServiceSummary[]
  /** Heading above the list; pass null to hide it */
  servicesHeading?: string | null
  /** Show the service menu beside the content. Off for pages outside the services section. */
  showRelated?: boolean
}

/** Service category page: an introduction followed by the services in the category. */
export function ServiceOverview({
  title,
  eyebrow,
  children,
  services,
  servicesHeading = 'What we offer',
  showRelated,
}: ServiceOverviewProps) {
  return (
    <ServiceArticle
      // eyebrow={eyebrow}
      title={title}
      showRelated={showRelated}
      after={
        <div className={children ? 'mt-16' : undefined}>
          {servicesHeading && <h2 className={`mb-8 ${typography.h2} text-ink`}>{servicesHeading}</h2>}
          <ServiceList services={services} />
        </div>
      }
    >
      {children}
    </ServiceArticle>
  )
}
