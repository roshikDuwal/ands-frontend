import { ServiceOverview } from '@/components/feature/services/serviceOverview'
import { BUSINESS_SERVICES } from '@/constants/content/services.constants'

export function BusinessServicesPage() {
  return (
    <ServiceOverview title="Business Services" services={BUSINESS_SERVICES}>
      <p>
        At ANDS, we provide a spectrum of services to help you with the routines and responsibilities of
        running your company, managing the business, and its money.
      </p>
      <p>This section demonstrates our day-to-day service offerings:</p>
      <ul>
        <li>management accounting</li>
        <li>payroll</li>
        <li>preparation of accounts.</li>
      </ul>
      <p>
        We can take on and manage these aspects of the business – and more – for you, allowing you time to do
        what you do best.We pride ourselves on providing reliable and responsible business-support services
        and nothing pleases us more than seeing our clients’ businesses succeed.
      </p>
    </ServiceOverview>
  )
}
