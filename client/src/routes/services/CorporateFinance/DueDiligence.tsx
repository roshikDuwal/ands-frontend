import { createFileRoute } from '@tanstack/react-router'
import { pageTitle } from '@/config/app.config'
import { DueDiligencePage } from '@/pages/services/corporateFinance/DueDiligencePage'

export const Route = createFileRoute('/services/CorporateFinance/DueDiligence')({
  head: () => ({ meta: [{ title: pageTitle('Due Diligence') }] }),
  component: DueDiligencePage,
})
