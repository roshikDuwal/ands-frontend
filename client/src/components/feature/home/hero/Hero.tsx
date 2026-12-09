import { Link } from '@tanstack/react-router'
import { buttonStyles } from '@/components/common/button'
import { typography } from '@/components/common/typography'
import { Photo } from '@/components/shared/photo'
import { appConfig } from '@/config/app.config'
import { HOME_STATS } from '@/constants/content/home.constants'
import { ROUTES } from '@/constants/routes/route.constants'
import { VerifiedIcon } from '@/icons'

/**
 * One clear promise instead of a rotating carousel: what the firm does, for whom, and what to do next.
 * Phones: text, buttons and figures first, photo below. Large screens: side by side.
 */
export function Hero() {
  return (
    <section className="overflow-hidden">
      <div className="page-container grid gap-12 pt-10 pb-16 lg:grid-cols-12 lg:items-center lg:gap-16 lg:pt-16 lg:pb-24">
        <div className="lg:col-span-6">
          <p className={`${typography.eyebrow} text-brand-teal`}>{appConfig.brandName} · Bhaktapur, Nepal</p>
          <h1 className="mt-4 font-primary text-display text-balance text-ink">
            Your finances and compliance, <span className="text-brand-teal">in order.</span>
          </h1>
          <p className={`mt-5 max-w-xl ${typography.lead} text-muted`}>
            Accounting, audit, tax and advisory for growing businesses in Nepal, so you can focus on running
            yours.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to={ROUTES.contact} className={buttonStyles('primary')}>
              Talk to an expert
            </Link>
            <Link to={ROUTES.services.root} className={buttonStyles('secondary')}>
              Explore services
            </Link>
          </div>

          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-ink/10 pt-6">
            {HOME_STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse gap-1">
                <dt className={`${typography.small} text-muted`}>{stat.label}</dt>
                <dd className={`${typography.h2} text-brand-teal tabular-nums`}>{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative lg:col-span-6">
          <Photo shot="heroPartners" priority className="aspect-[4/3] w-full rounded-2xl lg:aspect-[5/4]" />
          {/* Credential badge overlapping the photo: trust at a glance */}
          <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-[0_12px_30px_-12px_rgb(0_0_0/0.3)] ring-1 ring-ink/5 sm:left-6">
            <VerifiedIcon className="size-7 shrink-0 text-brand-teal" aria-hidden />
            <div>
              <p className={`${typography.small} font-semibold text-ink`}>Registered with ICAN</p>
              <p className={`${typography.caption} text-muted`}>{appConfig.registration}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
