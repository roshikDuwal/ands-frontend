import { buttonStyles } from '@/components/common/button'
import { typography } from '@/components/common/typography'
import { ComplianceCheckButton } from '@/components/shared/complianceCheckButton'
import { COMPLIANCE_CHECK } from '@/constants/content/cta.constants'
import { HOME_STATS } from '@/constants/content/home.constants'
import { ROUTES } from '@/constants/routes/route.constants'
import { Link } from '@tanstack/react-router'


export function Hero() {
  return (
    <section className="overflow-hidden">
      <div className="page-container pt-14 pb-20 lg:pt-24 lg:pb-28">
        {/* <p
          className={`inline-flex items-center gap-2 rounded-full border border-line px-3.5 py-1.5 ${typography.eyebrow} text-muted motion-safe:animate-rise`}
        >
          <span className="size-1.5 rounded-full bg-brand-teal" aria-hidden />
          {appConfig.brandName} · {appConfig.location}
        </p> */}

        <h1 className="mt-2 max-w-5xl font-primary text-display text-balance text-ink motion-safe:animate-rise motion-safe:[animation-delay:80ms]">
          Your accounts, tax and compliance, <em className="text-brand-teal">handled by one team.</em>
        </h1>

        <div className="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="motion-safe:animate-rise motion-safe:[animation-delay:160ms] lg:col-span-6">
            <p className={`max-w-xl ${typography.lead} text-muted`}>
              From company registration and bookkeeping to VAT, TDS, payroll, SSF and OCR filings, we handle
              it all and explain it in plain Nepali.{' '}
              {/* <span className="text-ink">You know the fee before we start.</span> */}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ComplianceCheckButton />
              <Link to={ROUTES.services.root} className={buttonStyles('secondary')}>
                Explore services
              </Link>
            </div>
            <p className={`mt-4 ${typography.small} text-muted`}>{COMPLIANCE_CHECK.hint}</p>
          </div>

          <dl className="grid grid-cols-3 gap-6 border-t border-line pt-6 motion-safe:animate-rise motion-safe:[animation-delay:240ms] lg:col-span-5 lg:col-start-8">
            {HOME_STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse gap-2">
                <dt className={`${typography.small} text-muted`}>{stat.label}</dt>
                <dd className={`${typography.h1} text-ink tabular-nums`}>{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* <div className="relative mt-14 motion-safe:animate-rise motion-safe:[animation-delay:320ms] lg:mt-20">
          <Photo
            shot="heroPartners"
            priority
            className="aspect-[4/3] w-full rounded-xl sm:aspect-[16/9] lg:aspect-[21/9]"
          />
    
          <div className="absolute bottom-4 left-4 flex items-center gap-3 rounded-xl bg-white/95 px-4 py-3 ring-1 ring-ink/5 backdrop-blur sm:bottom-6 sm:left-6">
            <VerifiedIcon className="size-7 shrink-0 text-brand-teal" aria-hidden />
            <div>
              <p className={`${typography.small} font-medium text-ink`}>Registered with ICAN</p>
              <p className={`${typography.caption} text-muted`}>{appConfig.registration}</p>
            </div>
          </div>
        </div> */}
      </div>
    </section>
  )
}
