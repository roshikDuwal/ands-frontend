import { Link } from '@tanstack/react-router'
import { buttonStyles } from '@/components/common/button'
import { typography } from '@/components/common/typography'
import { ComplianceCheckButton } from '@/components/shared/complianceCheckButton'
import { appConfig } from '@/config/app.config'
import { COMPLIANCE_CHECK } from '@/constants/content/cta.constants'
import { HERO_CHECK_ITEMS, HOME_STATS } from '@/constants/content/home.constants'
import { ROUTES } from '@/constants/routes/route.constants'
import { CheckIcon, VerifiedIcon, WhatsAppIcon } from '@/icons'

/**
 * One clear promise instead of a rotating carousel: one team for accounts, tax and compliance,
 * and one next step: the free compliance check on WhatsApp.
 * Phones: text, buttons and figures first, the check card below. Large screens: side by side.
 * The card stands in for a photo until real photos of the team exist.
 */
export function Hero() {
  return (
    <section className="overflow-hidden">
      <div className="page-container grid gap-12 pt-10 pb-16 lg:grid-cols-12 lg:items-center lg:gap-16 lg:pt-16 lg:pb-24">
        <div className="lg:col-span-6">
          <p className={`${typography.eyebrow} text-brand-teal`}>
            {appConfig.brandName} · {appConfig.location}
          </p>
          <h1 className="mt-4 font-primary text-display text-balance text-ink">
            Your accounts, tax and compliance, <span className="text-brand-teal">handled by one team.</span>
          </h1>
          <p className={`mt-5 max-w-xl ${typography.lead} text-muted`}>
            From company registration and bookkeeping to VAT, TDS, payroll, SSF and OCR filings, we handle it
            all and explain it in plain Nepali. You know the fee before we start.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ComplianceCheckButton />
            <Link to={ROUTES.services.root} className={buttonStyles('secondary')}>
              Explore services
            </Link>
          </div>
          <p className={`mt-3 ${typography.small} text-muted`}>{COMPLIANCE_CHECK.hint}</p>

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
          <CheckCard />
          {/* Credential badge overlapping the card: trust at a glance */}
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

/** What the free compliance check covers, shown where a photo would usually go */
function CheckCard() {
  return (
    <div className="rounded-2xl bg-brand-teal-dark p-6 pb-14 text-white shadow-[0_30px_60px_-30px_rgb(19_71_81/0.6)] sm:p-8 sm:pb-16">
      <div className="flex items-center justify-between gap-4">
        <p className={`${typography.eyebrow} text-brand-teal-light`}>{COMPLIANCE_CHECK.shortLabel}</p>
        <WhatsAppIcon className="size-6 shrink-0 text-brand-teal-light" aria-hidden />
      </div>
      <p className={`mt-3 ${typography.h3} text-white`}>We check what’s pending for you</p>

      <ul className="mt-6 divide-y divide-white/10 border-y border-white/10">
        {HERO_CHECK_ITEMS.map(({ title, detail }) => (
          <li key={title} className="flex items-start gap-3 py-3">
            <CheckIcon className="mt-0.5 size-5 shrink-0 text-brand-teal-light" aria-hidden />
            <div>
              <p className={`${typography.small} font-semibold text-white`}>{title}</p>
              <p className={`${typography.caption} text-white/70`}>{detail}</p>
            </div>
          </li>
        ))}
      </ul>

      <p className={`mt-5 ${typography.caption} text-white/70`}>15 minutes · Free · Confidential</p>
    </div>
  )
}
