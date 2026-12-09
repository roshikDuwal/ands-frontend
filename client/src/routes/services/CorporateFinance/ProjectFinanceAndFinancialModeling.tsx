import { createFileRoute } from '@tanstack/react-router'
import { pageTitle } from '@/config/app.config'
import { ProjectFinancingPage } from '@/pages/services/corporateFinance/ProjectFinancingPage'

export const Route = createFileRoute('/services/CorporateFinance/ProjectFinanceAndFinancialModeling')({
  head: () => ({ meta: [{ title: pageTitle('Project Finance and Financial Modeling') }] }),
  component: ProjectFinancingPage,
})
