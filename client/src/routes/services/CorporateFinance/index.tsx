import { createFileRoute } from '@tanstack/react-router'
import { pageTitle } from '@/config/app.config'
import { CorporateFinancePage } from '@/pages/services/corporateFinance/CorporateFinancePage'

export const Route = createFileRoute('/services/CorporateFinance/')({
  head: () => ({ meta: [{ title: pageTitle('Corporate Finance') }] }),
  component: CorporateFinancePage,
})
