import { AboutTeaser } from '@/components/feature/home/aboutTeaser'
import { Hero } from '@/components/feature/home/hero'
import { HomeServices } from '@/components/feature/home/homeServices'
import { Industries } from '@/components/feature/home/industries'
import { ProcessSteps } from '@/components/feature/home/processSteps'
import { ContactNextStep } from '@/components/feature/services/serviceArticle'

/**
 * The home page tells one story, in order:
 * what we promise → what we do → how we work → who we are → who we work with → talk to us.
 */
export function HomePage() {
  return (
    <>
      <Hero />
      <HomeServices />
      <ProcessSteps />
      <AboutTeaser />
      <Industries />
      <ContactNextStep />
    </>
  )
}
