import { Link } from '@tanstack/react-router'
import { SectionHeading, typography } from '@/components/common/typography'
import { CLIENT_SECTORS } from '@/constants/content/clientSectors.constants'
import { AUDIENCES } from '@/constants/content/home.constants'
import { ROUTES } from '@/constants/routes/route.constants'
import { ArrowRightIcon } from '@/icons'

/**
 * Answers "Is my business too small for a consultant?" (no, and here is who we already help),
 * then the industries the firm knows well, each opening the Clients page filtered to it.
 */
export function WhoWeHelp() {
  return (
    <section className="bg-panel section-y">
      <div className="page-container">
        <SectionHeading
          align="left"
          eyebrow="Who we help"
          title={
            <>
              No business is <em>too small.</em>
            </>
          }
          lead="From a single shop to a growing company, and no question is too basic."
          className="max-w-3xl"
        />

        <ul className="mt-14 grid gap-px overflow-hidden rounded-xl bg-line ring-1 ring-line sm:grid-cols-2 lg:mt-16 lg:grid-cols-5">
          {AUDIENCES.map(({ title, description, icon: Icon }) => (
            <li key={title} className="reveal bg-white p-6 lg:p-7">
              <Icon className="size-7 text-brand-teal" aria-hidden />
              <h3 className={`mt-6 ${typography.h4} text-ink`}>{title}</h3>
              <p className={`mt-2 ${typography.small} text-muted`}>{description}</p>
            </li>
          ))}
        </ul>

        <div className="mt-20 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between lg:mt-24">
          <h3 className={`${typography.h3} text-ink`}>Industries we know well</h3>
          <Link
            to={ROUTES.clients}
            className={`group inline-flex items-center gap-2 ${typography.label} text-ink hover:text-brand-teal`}
          >
            See our clients
            <ArrowRightIcon
              className="size-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
              aria-hidden
            />
          </Link>
        </div>

        <ul className="mt-6 grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
          {CLIENT_SECTORS.map(({ id, title, summary, icon: Icon }) => (
            <li
              key={id}
              className="reveal border-b border-line sm:odd:border-r lg:border-r lg:last:border-r-0"
            >
              {/* Each industry opens the Clients page already filtered to it */}
              <Link
                to={ROUTES.clients}
                search={{ sector: id }}
                className="group flex h-full gap-4 py-6 transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-teal motion-reduce:transition-none sm:flex-col sm:px-6"
              >
                <Icon className="size-6 shrink-0 text-brand-teal" aria-hidden />
                <div>
                  <p className={`${typography.h4} text-ink transition-colors group-hover:text-brand-teal`}>
                    {title}
                  </p>
                  <p className={`mt-1.5 ${typography.small} text-muted`}>{summary}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
