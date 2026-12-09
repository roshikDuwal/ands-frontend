import { ServiceOverview } from '@/components/feature/services/serviceOverview'
import { MANAGEMENT_CONSULTANCY_SERVICES } from '@/constants/content/services.constants'

export function ManagementConsultancyPage() {
  return (
    <ServiceOverview title="Management Consultancy" services={MANAGEMENT_CONSULTANCY_SERVICES}>
      <p>
        <strong>Management consulting</strong> is the practice of helping organizations to improve their
        performance, primarily through the analysis of existing organizational problems and development of
        plans for improvement. Organizations may draw upon the services of ANDS management consultants for a
        number of reasons, including gaining external (and presumably objective) advice and access to the
        consultants’ specialized expertise.
        <br />
        As a result of their exposure to and relationships with numerous organizations, ANDS is also said to
        be aware of industry “best practices”, although the transferability of such practices from one
        organization to another may be limited by the specific nature of situation under consideration.
      </p>
    </ServiceOverview>
  )
}
