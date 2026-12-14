import { createFileRoute } from '@tanstack/react-router'
import { pageTitle } from '@/config/app.config'
import { CompanyRegistrationPage } from '@/pages/services/taxAndCompliance/CompanyRegistrationPage'

export const Route = createFileRoute('/services/TaxAndCompliance/CompanyRegistration')({
  head: () => ({ meta: [{ title: pageTitle('Company Registration') }] }),
  component: CompanyRegistrationPage,
})
