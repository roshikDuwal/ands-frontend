import { Link } from '@tanstack/react-router'
import type { ServiceSummary } from '@/model/services/service.model'
import { serviceCardStyles as s, type ServiceCardLayout } from './ServiceCard.styles'

interface ServiceCardProps {
  service: ServiceSummary
  layout?: ServiceCardLayout
}

export function ServiceCard({ service, layout = 'list' }: ServiceCardProps) {
  return (
    <article className={s.card[layout]}>
      <div className={s.body}>
        <h3 className={s.title[layout]}>{service.title}</h3>
        <p className={s.description}>
          {service.description}
          {service.to && (
            <Link to={service.to} className={s.readMore}>
              Read More
            </Link>
          )}
        </p>
      </div>
    </article>
  )
}
