import { ServiceOverview } from '@/components/feature/services/serviceOverview'
import { AUDIT_AND_ASSURANCE_SERVICES } from '@/constants/content/services.constants'

export function AuditAndAssurancePage() {
  return (
    <ServiceOverview title="Audit & Assurance" services={AUDIT_AND_ASSURANCE_SERVICES}>
      <p>
        An audit is much more than a formality; it’s a real necessity to protect a business and encourage it
        to thrive. Early warnings, open communication and pragmatic resolution of issues are all essential
        features of our approach.
        <br />
        We maintain excellent relationships with our clients by taking the time to truly understand their
        business and provide a quality led, risk-focused service.
      </p>
    </ServiceOverview>
  )
}
