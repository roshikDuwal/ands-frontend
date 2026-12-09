import { createFileRoute } from '@tanstack/react-router'
import { pageTitle } from '@/config/app.config'
import { InternalAuditPage } from '@/pages/services/auditAndAssurance/InternalAuditPage'

export const Route = createFileRoute('/services/Auditandassurance/InternalAudit')({
  head: () => ({ meta: [{ title: pageTitle('Internal Audit') }] }),
  component: InternalAuditPage,
})
