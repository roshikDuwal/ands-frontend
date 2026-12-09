import { createFileRoute } from '@tanstack/react-router'
import { pageTitle } from '@/config/app.config'
import { NasReportingPage } from '@/pages/services/auditAndAssurance/NasReportingPage'

export const Route = createFileRoute('/services/Auditandassurance/Nasreporting')({
  head: () => ({ meta: [{ title: pageTitle('NAS Reporting') }] }),
  component: NasReportingPage,
})
