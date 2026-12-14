/// <reference types="vite/client" />
import type { ReactNode } from 'react'
import { createRootRoute, HeadContent, Outlet, Scripts } from '@tanstack/react-router'
import { appConfig } from '@/config/app.config'
import { MainLayout } from '@/layout/mainLayout'
import { NotFoundPage } from '@/pages/error/NotFoundPage'
import appCss from '@/styles/global.css?url'

const GOOGLE_FONTS_URL =
  'https://fonts.googleapis.com/css2?family=Geist:wght@300..700&family=Figtree:wght@400..600&family=Instrument+Serif:ital@0;1&display=swap'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'theme-color', content: '#1b5e6b' },
      { name: 'description', content: appConfig.description },
      { name: 'keywords', content: appConfig.keywords },
      { title: appConfig.name },
    ],
    links: [
      { rel: 'icon', href: '/favicon.ico' },
      { rel: 'manifest', href: '/manifest.json' },
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
      { rel: 'stylesheet', href: GOOGLE_FONTS_URL },
      { rel: 'stylesheet', href: appCss },
    ],
  }),
  shellComponent: RootDocument,
  component: RootComponent,
  notFoundComponent: NotFoundPage,
})

/** The HTML document itself: rendered on the server for every page. */
function RootDocument({ children }: { children: ReactNode }) {
  return (
    // Browser extensions (screen recorders, writing and colour-picker tools) add attributes to
    // <html> and <body> before React loads. suppressHydrationWarning ignores attribute differences
    // on these two elements only; mismatches anywhere inside the page are still reported.
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body suppressHydrationWarning>
        {children}
        <Scripts />
      </body>
    </html>
  )
}

function RootComponent() {
  return (
    <MainLayout>
      <Outlet />
    </MainLayout>
  )
}
