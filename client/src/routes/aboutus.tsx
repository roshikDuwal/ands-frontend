import { createFileRoute } from '@tanstack/react-router'
import { pageTitle } from '@/config/app.config'
import { AboutPage } from '@/pages/about/AboutPage'

export const Route = createFileRoute('/aboutus')({
  head: () => ({ meta: [{ title: pageTitle('About Us') }] }),
  component: AboutPage,
})
