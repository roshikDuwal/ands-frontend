import { Link } from '@tanstack/react-router'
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
 * Each category is a ruled chapter with a serif number. Large screens: description left, services right.
 */
export function ServicesPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Home', to: ROUTES.home }, { label: 'Services' }]}
        eyebrow="What we do"
        title={
          <>
            Services that keep your business <em>in order.</em>
          </>
        }
        lead="Whether you are an owner-managed business, a public sector organisation, a private individual or a listed company with overseas operations, we help you meet your obligations and reach your goals."
      />

      <section className="section-y">
        <ol className="page-container space-y-20 lg:space-y-28">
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
  const { label, to, overview, children } = category
  const services = children ?? []

  return (
    <article className="grid gap-10 border-t border-line pt-10 lg:grid-cols-12 lg:gap-16 lg:pt-14">
      <div className="lg:col-span-5">
        <span className="font-serif text-h1 text-brand-teal italic tabular-nums" aria-hidden>
          {String(number).padStart(2, '0')}
        </span>

        <h2 className={`mt-4 ${typography.h2} text-ink`}>
          {label}
          {!to && (
            <span
              className={`ml-3 inline-block rounded-full border border-line px-2.5 py-1 align-middle ${typography.caption} font-medium tracking-normal text-muted`}
            >
              Coming soon
            </span>
          )}
        </h2>
        {overview && <p className={`mt-4 ${typography.body} text-muted`}>{overview}</p>}

        {to && (
          <Link
            to={to}
            className={`group mt-8 inline-flex items-center gap-2 ${typography.label} text-ink hover:text-brand-teal`}
          >
            Explore {label}
            <ArrowRightIcon className={arrow} aria-hidden />
          </Link>
        )}
      </div>

      {services.length > 0 && (
        <ul className="border-t border-line lg:col-span-6 lg:col-start-7 lg:border-t-0">
          {services.map((service) => (
            <li key={service.label} className="border-b border-line">
              {service.to ? (
                <Link
                  to={service.to}
                  className={`group flex min-h-16 items-center justify-between gap-4 py-4 ${typography.h3} text-ink transition-colors hover:text-brand-teal`}
                >
                  {service.label}
                  <ArrowRightIcon className={`${arrow} text-brand-teal`} aria-hidden />
                </Link>
              ) : (
                <span className={`flex min-h-16 items-center py-4 ${typography.h3} text-muted`}>
                  {service.label}
                </span>
              )}
            </li>
          ))}
        </ul>
      )}
    </article>
  )
}
