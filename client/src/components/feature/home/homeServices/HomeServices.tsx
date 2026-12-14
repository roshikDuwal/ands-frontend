import { Link } from '@tanstack/react-router'
import { cardStyles } from '@/components/common/card'
import { SectionHeading, typography } from '@/components/common/typography'
import { SERVICES_NAV } from '@/constants/navigation.constants'
import { ROUTES } from '@/constants/routes/route.constants'
import { ArrowRightIcon } from '@/icons'

/** Service categories that have a page */
const CATEGORIES = SERVICES_NAV.filter((category) => category.to)

/** Every service category as a card that leads to its page: the first step from home into services. */
export function HomeServices() {
  return (
    <section className="bg-panel section-y">
      <div className="page-container">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            align="left"
            // eyebrow="What we do"
            title={
              <>
                Services built around <em>your business.</em>
              </>
            }
            lead="From keeping your books in order to advising on your next big decision."
          />
          <Link
            to={ROUTES.services.root}
            className={`group inline-flex shrink-0 items-center gap-2 ${typography.label} text-ink hover:text-brand-teal`}
          >
            View all services
            <ArrowRightIcon
              className="size-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
              aria-hidden
            />
          </Link>
        </div>

        {/* One equal card per category, all in one row from tablet width up */}
        <ul className="mt-14 grid gap-4 md:grid-cols-3 lg:mt-16 lg:gap-6">
          {CATEGORIES.map(({ label, to, description, icon: Icon, children }) => (
            <li key={label} className="reveal">
              <Link
                to={to}
                className={`group flex h-full flex-col ${cardStyles({ hover: 'lift', padding: 'lg' })}`}
              >
                {Icon && (
                  <span className="grid size-11 place-items-center rounded-lg border border-line text-brand-teal transition-colors duration-300 group-hover:border-brand-teal group-hover:bg-brand-teal group-hover:text-white">
                    <Icon className="size-6" aria-hidden />
                  </span>
                )}
                <h3 className={`mt-8 ${typography.h3} text-ink`}>{label}</h3>
                <p className={`mt-2 ${typography.small} text-muted`}>{description}</p>

                {children && (
                  <ul className={`mt-4 grid gap-1.5 ${typography.small} text-ink`}>
                    {children.map((child) => (
                      <li key={child.label} className="flex gap-2">
                        <span className="mt-[0.7em] h-px w-3 shrink-0 bg-brand-teal" aria-hidden />
                        {child.label}
                      </li>
                    ))}
                  </ul>
                )}

                <span
                  className={`mt-auto inline-flex items-center gap-2 pt-8 ${typography.label} text-ink group-hover:text-brand-teal`}
                >
                  Learn more
                  <ArrowRightIcon
                    className="size-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
                    aria-hidden
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
