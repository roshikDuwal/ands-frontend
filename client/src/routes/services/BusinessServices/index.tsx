import { createFileRoute } from '@tanstack/react-router'
import { pageTitle } from '@/config/app.config'
import { BusinessServicesPage } from '@/pages/services/businessServices/BusinessServicesPage'

export const Route = createFileRoute('/services/BusinessServices/')({
  head: () => ({ meta: [{ title: pageTitle('Business Services') }] }),
  component: BusinessServicesPage,
})
