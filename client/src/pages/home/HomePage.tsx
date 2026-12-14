import { AboutTeaser } from '@/components/feature/home/aboutTeaser'
import { ClientLogos } from '@/components/feature/home/clientLogos'
import { FilingRescue } from '@/components/feature/home/filingRescue'
import { Hero } from '@/components/feature/home/hero'
import { HomeServices } from '@/components/feature/home/homeServices'
import { Myths } from '@/components/feature/home/myths'
import { ProcessSteps } from '@/components/feature/home/processSteps'
import { WhoWeHelp } from '@/components/feature/home/whoWeHelp'
import { WhyAnds } from '@/components/feature/home/whyAnds'

/**
 * The home page answers a visitor's questions in order:
 * what do you do → who already trusts you (client logos) → which services → why you → how does it work → who are you →
 * is my business too small, and do you know my industry? → do I even need this? →
 * I'm behind, can you help? (free, confidential check).
 * Backgrounds alternate white / grey / dark so each section reads as its own chapter.
 */
export function HomePage() {
  return (
    <>
      <Hero />
      <ClientLogos />
      <HomeServices />
      <WhyAnds />
      <ProcessSteps />
      <AboutTeaser />
      <WhoWeHelp />
      <Myths />
      <FilingRescue />
    </>
  )
}
