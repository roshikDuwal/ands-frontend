import { createFileRoute } from '@tanstack/react-router'
import { pageTitle } from '@/config/app.config'
import { AuditAndAssurancePage } from '@/pages/services/auditAndAssurance/AuditAndAssurancePage'

export const Route = createFileRoute('/services/Auditandassurance/')({
  head: () => ({ meta: [{ title: pageTitle('Audit and Assurance') }] }),
  component: AuditAndAssurancePage,
})
