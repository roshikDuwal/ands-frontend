import { FilingRescue } from '@/components/feature/home/filingRescue'
import { Hero } from '@/components/feature/home/hero'
import { HomeServices } from '@/components/feature/home/homeServices'
import { Industries } from '@/components/feature/home/industries'
import { Myths } from '@/components/feature/home/myths'
import { ProcessSteps } from '@/components/feature/home/processSteps'
import { WhoWeHelp } from '@/components/feature/home/whoWeHelp'
import { WhyAnds } from '@/components/feature/home/whyAnds'
import { ContactNextStep } from '@/components/feature/services/serviceArticle'

/**
 * The home page answers a visitor's questions in order:
 * what do you do → I'm behind, can you help? → which services → why you → do I even need this? →
 * how does it work → is my business too small? → who do you work with → free check.
 */
export function HomePage() {
  return (
    <>
      <Hero />
      <FilingRescue />
      <HomeServices />
      <WhyAnds />
      <Myths />
      <ProcessSteps />
      <WhoWeHelp />
      <Industries />
      <ContactNextStep />
    </>
  )
}
