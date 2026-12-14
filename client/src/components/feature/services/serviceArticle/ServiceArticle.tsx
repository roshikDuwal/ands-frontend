import type { ReactNode } from 'react'
import { ContactCard } from '@/components/shared/contactCard'
import { NextStep } from '@/components/shared/nextStep'
import { PageHero } from '@/components/shared/pageHero'
import type { Crumb } from '@/components/shared/breadcrumbs'
import { ROUTES } from '@/constants/routes/route.constants'
import { useServiceTrail } from '@/hooks/services/useServiceTrail'
import { RelatedServices } from '../relatedServices'
import { serviceArticleStyles as s } from './ServiceArticle.styles'

interface ServiceArticleProps {
  title: string
  /** Shown above the title. Defaults to the page's service category. */
  eyebrow?: string
  /** Summary under the title. Defaults to the category's one-line description on category pages. */
  lead?: ReactNode
  /** The write-up, as plain HTML */
  children?: ReactNode
  /** Extra content in the main column after the write-up, e.g. a list of services */
  after?: ReactNode
  /** Show the service menu beside the content. Off for pages outside the services section. */
  showRelated?: boolean
}

/**
 * Template for every service page: page hero with breadcrumbs, the write-up,
 * a side panel to talk to a specialist or move to a related service, and a closing next step.
 */
export function ServiceArticle({
  title,
  eyebrow,
  lead,
  children,
  after,
  showRelated = true,
}: ServiceArticleProps) {
  const { category, service } = useServiceTrail()

  const breadcrumbs: Crumb[] = [{ label: 'Home', to: ROUTES.home }]
  if (category) {
    breadcrumbs.push({ label: 'Services', to: ROUTES.services.root })
    if (service) breadcrumbs.push({ label: category.label, to: category.to })
  }
  breadcrumbs.push({ label: title })

  return (
    <>
      <PageHero
        breadcrumbs={breadcrumbs}
        // eyebrow={eyebrow ?? (service ? category?.label : 'Our services')}
        title={title}
        lead={lead ?? (service ? undefined : category?.description)}
      />

      <div className={s.layout}>
        <div className={s.main}>
          {children && <div className={s.prose}>{children}</div>}
          {after}
        </div>

        <aside className={s.aside}>
          <div className={s.asideInner}>
            <ContactCard topic={(service ?? category)?.label} />
            {showRelated && <RelatedServices category={category} />}
          </div>
        </aside>
      </div>

      <ContactNextStep />
    </>
  )
}

/** The end of every service page: from reading about a service to a free compliance check. */
export function ContactNextStep() {
  return (
    <NextStep
      title="Not sure what’s pending for your business?"
      description="Small businesses, startups and individuals are welcome, and no question is too basic. We’ll check where you stand, for free."
    />
  )
}
