import { ServiceOverview } from '@/components/feature/services/serviceOverview'
import { TAX_AND_COMPLIANCE_SERVICES } from '@/constants/content/services.constants'

export function TaxAndCompliancePage() {
  return (
    <ServiceOverview title="Tax & Compliance" services={TAX_AND_COMPLIANCE_SERVICES}>
      <p>
        Compliance runs all year, not just at year end. VAT, TDS and SSF fall due every month, and missed
        deadlines bring fines. We handle the whole process with IRD, OCR, SSF and the labour office, so you
        don’t have to keep track of it yourself.
      </p>
      <p>
        Most clients start with one job, such as registering a company or catching up on late returns, and
        then stay with our monthly plan so they never fall behind again. Small businesses, freelancers and
        individuals are welcome, and no question is too basic.
      </p>
    </ServiceOverview>
  )
}
