import { createFileRoute } from '@tanstack/react-router'
import { pageTitle } from '@/config/app.config'
import { ContactPage } from '@/pages/contact/ContactPage'

export const Route = createFileRoute('/contact')({
  head: () => ({ meta: [{ title: pageTitle('Contact Us') }] }),
  component: ContactPage,
})
