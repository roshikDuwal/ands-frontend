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
      <PageHero
        breadcrumbs={[{ label: 'Home', to: ROUTES.home }, { label: 'Our clients' }]}
        // eyebrow="Our clients"
        title={
          <>
            The businesses that <em>trust us.</em>
          </>
        }
        lead="From manufacturers and banks to builders and tech ventures, we keep the books and compliance of organisations across Nepal in order."
      >
        <dl className="grid max-w-md grid-cols-2 gap-6 border-t border-line pt-6">
          <Figure value={CLIENTS.length} label="Organisations" />
          <Figure value={CLIENT_SECTORS.length} label="Industries" />
        </dl>
      </PageHero>

      <ClientDirectory />

      <NextStep
        title={
          <>
            Could your business <em>be next?</em>
          </>
        }
        description="Tell us about your business and we’ll tell you what’s pending, for free."
      />
    </>
  )
}

function Figure({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col-reverse gap-2">
      <dt className={`${typography.small} text-muted`}>{label}</dt>
      <dd className={`${typography.h1} text-ink tabular-nums`}>{value}</dd>
    </div>
  )
}
