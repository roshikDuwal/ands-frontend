import { createFileRoute } from '@tanstack/react-router'
import { pageTitle } from '@/config/app.config'
import { MonthlyAccountingPage } from '@/pages/services/taxAndCompliance/MonthlyAccountingPage'

export const Route = createFileRoute('/services/TaxAndCompliance/MonthlyAccounting')({
  head: () => ({ meta: [{ title: pageTitle('Monthly Accounting & Compliance') }] }),
  component: MonthlyAccountingPage,
})
