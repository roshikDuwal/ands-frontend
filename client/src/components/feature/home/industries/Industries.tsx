import { Link } from '@tanstack/react-router'
import { SectionHeading, typography } from '@/components/common/typography'
import { CLIENT_SECTORS } from '@/constants/content/clientSectors.constants'
import { ROUTES } from '@/constants/routes/route.constants'
import { ArrowRightIcon } from '@/icons'

/** The industries the firm serves, in one line each; the full stories are on the Clients page. */
export function Industries() {
  return (
    <section className="bg-panel section-y">
      <div className="page-container">
        <SectionHeading
          eyebrow="Who we work with"
          title="Industries we know well"
          lead="Experience across sectors means we understand the rules, risks and pressures your business faces."
        />

        <ul className="mt-10 grid gap-px overflow-hidden rounded-2xl bg-ink/10 ring-1 ring-ink/10 sm:grid-cols-2 lg:grid-cols-4">
          {CLIENT_SECTORS.map(({ id, title, summary, icon: Icon }) => (
            <li key={id} className="reveal bg-white">
              {/* Each industry opens the Clients page already filtered to it */}
              <Link
                to={ROUTES.clients}
                search={{ sector: id }}
                className="group flex h-full gap-4 p-6 transition-colors hover:bg-brand-teal-light focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-teal motion-reduce:transition-none sm:flex-col"
              >
                <Icon className="size-8 shrink-0 text-brand-teal" aria-hidden />
                <div>
                  <h3 className={`${typography.h4} text-ink group-hover:text-brand-teal`}>{title}</h3>
                  <p className={`mt-1.5 ${typography.small} text-muted`}>{summary}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex justify-center">
          <Link
            to={ROUTES.clients}
            className={`group inline-flex items-center gap-2 ${typography.label} text-brand-teal`}
          >
            See our clients
            <ArrowRightIcon
              className="size-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
              aria-hidden
            />
          </Link>
        </div>
      </div>
    </section>
  )
}
