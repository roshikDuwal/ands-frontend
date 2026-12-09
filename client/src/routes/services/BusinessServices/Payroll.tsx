import { createFileRoute } from '@tanstack/react-router'
import { pageTitle } from '@/config/app.config'
import { PayrollPage } from '@/pages/services/businessServices/PayrollPage'

export const Route = createFileRoute('/services/BusinessServices/Payroll')({
  head: () => ({ meta: [{ title: pageTitle('Payroll Services') }] }),
  component: PayrollPage,
})
