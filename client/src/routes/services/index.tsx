import { createFileRoute } from '@tanstack/react-router'
import { pageTitle } from '@/config/app.config'
import { ServicesPage } from '@/pages/services/ServicesPage'

export const Route = createFileRoute('/services/')({
  head: () => ({ meta: [{ title: pageTitle('Services') }] }),
  component: ServicesPage,
})
