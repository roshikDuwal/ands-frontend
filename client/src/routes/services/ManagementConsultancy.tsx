import { createFileRoute } from '@tanstack/react-router'
import { pageTitle } from '@/config/app.config'
import { ManagementConsultancyPage } from '@/pages/services/ManagementConsultancyPage'

export const Route = createFileRoute('/services/ManagementConsultancy')({
  head: () => ({ meta: [{ title: pageTitle('Management Consultancy') }] }),
  component: ManagementConsultancyPage,
})
