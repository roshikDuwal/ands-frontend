import type { ReactNode } from 'react'
import type { ServiceSummary } from '@/model/services/service.model'
import { ServiceArticle } from '../serviceArticle'
import { ServiceCard } from '../serviceCard'

interface ServiceOverviewProps {
  title: string
  /** Introductory copy shown under the title */
  children?: ReactNode
  services: ServiceSummary[]
  /** Heading above the cards; pass null to hide it */
  servicesHeading?: string | null
}

/** Service category page: an introduction followed by cards for each service in the category. */
export function ServiceOverview({
  title,
  children,
  services,
  servicesHeading = 'Our Services',
}: ServiceOverviewProps) {
  return (
    <>
      <ServiceArticle title={title}>{children}</ServiceArticle>

      <div className="flex w-full justify-center px-2.5 pt-[50px] tracking-[1px]">
        <div className="mb-[30px] flex w-4/5 flex-col items-center">
          {servicesHeading && (
            <h2 className="mb-2.5 w-full text-left font-raleway text-[28px] leading-7 font-extrabold">
              {servicesHeading}
            </h2>
          )}
          {services.map((service) => (
            <ServiceCard key={service.title} service={service} layout="list" />
          ))}
        </div>
      </div>
    </>
  )
}
