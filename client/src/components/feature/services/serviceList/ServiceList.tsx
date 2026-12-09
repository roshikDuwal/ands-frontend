import { Link } from '@tanstack/react-router'
import { typography } from '@/components/common/typography'
import type { ServiceSummary } from '@/model/services/service.model'
import { ArrowRightIcon } from '@/icons'

const row = 'flex items-start justify-between gap-6 py-6'

/**
 * The services in a category as a ruled list. Rows with a page are links: the whole row is the
 * tap target and the arrow moves on hover. Rows without a page are plain text, never fake links.
 */
export function ServiceList({ services }: { services: ServiceSummary[] }) {
  return (
    <ul className="divide-y divide-ink/10 border-y border-ink/10">
      {services.map((service) => (
        <li key={service.title} className="reveal">
          {service.to ? (
            <Link
              to={service.to}
              className={`group ${row} -mx-4 rounded-xl px-4 transition-colors hover:bg-panel focus-visible:outline-2 focus-visible:outline-brand-teal motion-reduce:transition-none`}
            >
              <Summary service={service} />
              <span className="mt-1 grid size-10 shrink-0 place-items-center rounded-full border border-brand-teal/30 text-brand-teal transition-colors group-hover:border-brand-teal group-hover:bg-brand-teal group-hover:text-white">
                <ArrowRightIcon
                  className="size-5 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
                  aria-hidden
                />
              </span>
            </Link>
          ) : (
            <div className={row}>
              <Summary service={service} />
            </div>
          )}
        </li>
      ))}
    </ul>
  )
}

function Summary({ service }: { service: ServiceSummary }) {
  return (
    <div className="min-w-0">
      <h3 className={`${typography.h3} text-ink group-hover:text-brand-teal first-letter:uppercase`}>
        {service.title}
      </h3>
      <p className={`mt-2 ${typography.body} text-muted`}>{service.description}</p>
    </div>
  )
}
