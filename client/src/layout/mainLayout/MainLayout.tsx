import type { ReactNode } from 'react'
import { Footer } from '@/components/layout/footer'
import { Header } from '@/components/layout/header'
import { FloatingWhatsApp } from '@/components/shared/floatingWhatsApp'
import { ScrollToTopButton } from '@/components/shared/scrollToTopButton'

export function MainLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <ScrollToTopButton />
      <FloatingWhatsApp />
    </div>
  )
}
