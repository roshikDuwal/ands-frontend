import { Link } from '@tanstack/react-router'
import { cardStyles } from '@/components/common/card'
import { SectionHeading, typography } from '@/components/common/typography'
import { SERVICES_NAV } from '@/constants/navigation.constants'
import { ROUTES } from '@/constants/routes/route.constants'
import { ArrowRightIcon } from '@/icons'
import { cn } from '@/utils/string/cn'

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
            eyebrow="What we do"
            title="Services built around your business"
            lead="From keeping your books in order to advising on your next big decision."
          />
          <Link
            to={ROUTES.services.root}
            className={`group inline-flex shrink-0 items-center gap-2 ${typography.label} text-brand-teal`}
          >
            View all services
            <ArrowRightIcon
              className="size-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
              aria-hidden
            />
          </Link>
        </div>

        {/* The first category (Tax & Compliance, the firm's core work) gets a double-width card */}
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {CATEGORIES.map(({ label, to, description, icon: Icon, children }, index) => (
            <li key={label} className={cn('reveal', index === 0 && 'sm:col-span-2')}>
              <Link to={to} className={`group flex h-full flex-col ${cardStyles({ hover: 'lift' })}`}>
                {Icon && (
                  <span className="grid size-12 place-items-center rounded-xl bg-brand-teal-light text-brand-teal transition-colors duration-300 group-hover:bg-brand-teal group-hover:text-white">
                    <Icon className="size-6" aria-hidden />
                  </span>
                )}
                <h3 className={`mt-5 ${typography.h3} text-ink`}>{label}</h3>
                <p className={`mt-2 ${typography.small} text-muted`}>{description}</p>

                {children && (
                  <ul
                    className={cn(
                      `mt-4 grid gap-1.5 ${typography.small} text-ink`,
                      index === 0 && 'sm:grid-cols-2 sm:gap-x-6',
                    )}
                  >
                    {children.map((child) => (
                      <li key={child.label} className="flex gap-2">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-teal" aria-hidden />
                        {child.label}
                      </li>
                    ))}
                  </ul>
                )}

                <span
                  className={`mt-auto inline-flex items-center gap-2 pt-6 ${typography.label} text-brand-teal`}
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
