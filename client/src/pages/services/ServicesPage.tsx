import { Link } from '@tanstack/react-router'
import { Card } from '@/components/common/card'
import { typography } from '@/components/common/typography'
import { ContactNextStep } from '@/components/feature/services/serviceArticle'
import { PageHero } from '@/components/shared/pageHero'
import { SERVICES_NAV, type NavLinkItem } from '@/constants/navigation.constants'
import { ROUTES } from '@/constants/routes/route.constants'
import { ArrowRightIcon } from '@/icons'

const arrow =
  'size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none'

/**
 * Every service category in order, each with its services one tap away.
 * Phones: one stacked card per category. Large screens: description left, services right.
 */
export function ServicesPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Home', to: ROUTES.home }, { label: 'Services' }]}
        eyebrow="What we do"
        title="Services that keep your business in order"
        lead="Whether you are an owner-managed business, a public sector organisation, a private individual or a listed company with overseas operations, we help you meet your obligations and reach your goals."
      />

      <section className="section-y">
        <ol className="page-container space-y-6">
          {SERVICES_NAV.map((category, index) => (
            <li key={category.label} className="reveal">
              <CategoryCard category={category} number={index + 1} />
            </li>
          ))}
        </ol>
      </section>

      <ContactNextStep />
    </>
  )
}

function CategoryCard({ category, number }: { category: NavLinkItem; number: number }) {
  const { label, to, overview, icon: Icon, children } = category
  const services = children ?? []

  return (
    <Card as="article" padding="xl" className="grid gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-5">
        <div className="flex items-center gap-4">
          {Icon && (
            <span className="grid size-12 place-items-center rounded-xl bg-brand-teal-light text-brand-teal">
              <Icon className="size-6" aria-hidden />
            </span>
          )}
          <span className={`${typography.eyebrow} text-muted tabular-nums`} aria-hidden>
            {String(number).padStart(2, '0')}
          </span>
        </div>

        <h2 className={`mt-5 ${typography.h2} text-ink`}>
          {label}
          {!to && (
            <span
              className={`ml-3 inline-block rounded-full bg-brand-teal-light px-2.5 py-1 align-middle ${typography.caption} font-medium text-brand-teal`}
            >
              Coming soon
            </span>
          )}
        </h2>
        {overview && <p className={`mt-3 ${typography.body} text-muted`}>{overview}</p>}

        {to && (
          <Link
            to={to}
            className={`group mt-6 inline-flex items-center gap-2 ${typography.label} text-brand-teal`}
          >
            Explore {label}
            <ArrowRightIcon className={arrow} aria-hidden />
          </Link>
        )}
      </div>

      {services.length > 0 && (
        <div className="lg:col-span-7">
          <p className={`mb-2 ${typography.eyebrow} text-brand-teal`}>Services</p>
          <ul className="border-t border-ink/10">
            {services.map((service) => (
              <li key={service.label} className="border-b border-ink/10">
                {service.to ? (
                  <Link
                    to={service.to}
                    className={`group flex min-h-14 items-center justify-between gap-4 py-3 ${typography.h4} text-ink transition-colors hover:text-brand-teal`}
                  >
                    {service.label}
                    <ArrowRightIcon className={`${arrow} text-brand-teal`} aria-hidden />
                  </Link>
                ) : (
                  <span className={`flex min-h-14 items-center py-3 ${typography.h4} text-muted`}>
                    {service.label}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </Card>
  )
}
