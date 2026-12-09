import { typography } from '@/components/common/typography'
import { ClientDirectory } from '@/components/feature/clients/clientDirectory'
import { NextStep } from '@/components/shared/nextStep'
import { PageHero } from '@/components/shared/pageHero'
import { CLIENT_SECTORS } from '@/constants/content/clientSectors.constants'
import { CLIENTS } from '@/constants/content/clients.constants'
import { ROUTES } from '@/constants/routes/route.constants'

/** Who we work with → filter by industry → see what we do for each client → talk to us. */
export function OurClientsPage() {
  return (
    <>
    

      <ClientDirectory />

      <NextStep
        title="Could your business be next?"
        description="Tell us about your business and we’ll show you how we can help."
        to={ROUTES.contact}
        cta="Talk to us"
      />
    </>
  )
}

function Figure({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col-reverse gap-1">
      <dt className={`${typography.small} text-muted`}>{label}</dt>
      <dd className={`${typography.h2} text-brand-teal tabular-nums`}>{value}</dd>
    </div>
  )
}
