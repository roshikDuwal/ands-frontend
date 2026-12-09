import { createFileRoute } from '@tanstack/react-router'
import { pageTitle } from '@/config/app.config'
import { OurClientsPage } from '@/pages/clients/OurClientsPage'

export const Route = createFileRoute('/ourclients')({
  head: () => ({ meta: [{ title: pageTitle('Our Clients') }] }),
  component: OurClientsPage,
})
