import { createFileRoute } from '@tanstack/react-router'
import { pageTitle } from '@/config/app.config'
import { LateFilingsPage } from '@/pages/services/taxAndCompliance/LateFilingsPage'

export const Route = createFileRoute('/services/TaxAndCompliance/LateFilingsAndPenaltyWaivers')({
  head: () => ({ meta: [{ title: pageTitle('Late Filings & Penalty Waivers') }] }),
  component: LateFilingsPage,
})
