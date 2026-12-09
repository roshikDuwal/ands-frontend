import { createFileRoute } from '@tanstack/react-router'
import { pageTitle } from '@/config/app.config'
import { ManagementAccountingPage } from '@/pages/services/businessServices/ManagementAccountingPage'

export const Route = createFileRoute('/services/BusinessServices/ManagementAccounting')({
  head: () => ({ meta: [{ title: pageTitle('Management Accounting') }] }),
  component: ManagementAccountingPage,
})
