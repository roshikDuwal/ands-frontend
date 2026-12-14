import { createFileRoute } from '@tanstack/react-router'
import { pageTitle } from '@/config/app.config'
import { TaxAndCompliancePage } from '@/pages/services/taxAndCompliance/TaxAndCompliancePage'

export const Route = createFileRoute('/services/TaxAndCompliance/')({
  head: () => ({ meta: [{ title: pageTitle('Tax & Compliance') }] }),
  component: TaxAndCompliancePage,
})
