import { Link } from '@tanstack/react-router'
import welcomePoster from '@/assets/images/video-poster.webp'
import welcomeVideo from '@/assets/videos/video.mp4'
import { buttonStyles } from '@/components/common/button'
import { ClientSectorGrid } from '@/components/feature/home/clientSectorGrid'
import { FeatureCard } from '@/components/feature/home/featureCard'
import { HeroSlider } from '@/components/feature/home/heroSlider'
import { HighlightsSlider } from '@/components/feature/home/highlightsSlider'
import { TeamSection } from '@/components/feature/home/teamSection'
import { VideoBanner } from '@/components/shared/videoBanner'
import { ROUTES } from '@/constants/routes/route.constants'
import { useScrollAnimations } from '@/hooks/common/useScrollAnimations'
import { IdeaIcon, NewsIcon, SettingsIcon } from '@/icons'

const FEATURES = [
  {
    icon: IdeaIcon,
    title: 'INTERNAL AUDIT',
    description:
      'Internal audits evaluate a company’s internal controls, including its corporate governance and accounting processes. These types of audits ensure compliance with laws and regulations and help to maintain accurate and timely financial reporting and data collection.',
  },
  {
    icon: NewsIcon,
    title: 'TAXATION',
    description:
      'There will frequently be several facets to every tax decision. To see how the questions around tax all fit together, ask ANDS. We have experience, knowledge and understanding of taxation and appreciate the needs of both business and personal clients.',
  },
  {
    icon: SettingsIcon,
    title: 'ADVISORY',
    description:
      'You don’t need consultants to tell you what you’re trying to accomplish or why. You need help figuring out how to get there. Whether you need to streamline operations, integrate acquisitions, perform investigations, convert to new systems or more.',
  },
]

export function HomePage() {
  useScrollAnimations()

  return (
    <>
      <HeroSlider />

      <section className="flex w-full justify-center pt-[50px] text-center tracking-[1px]">
        <div className="w-[90%] lg:w-[70%]">
          <h1
            data-aos="fade-up"
            className="mb-5 font-dosis text-2xl leading-tight font-bold sm:text-[1.8rem] md:text-[2rem] lg:text-[2.5rem]"
          >
            WELCOME TO ANDS CONSULTING GROUP, ONE OF THE GROWING ACCOUNTANCY AND CONSULTING FIRM IN NEPAL
          </h1>
          <div
            data-aos="zoom-in"
            className="flex flex-col items-center justify-center lg:flex-row lg:items-start"
          >
            {FEATURES.map((feature) => (
              <FeatureCard key={feature.title} {...feature} />
            ))}
          </div>
        </div>
      </section>

      <HighlightsSlider />
      <TeamSection />
      <ClientSectorGrid />

      {/* At the bottom of the page, so it only downloads when the visitor scrolls near it */}
      <VideoBanner src={welcomeVideo} poster={welcomePoster} loading="lazy">
        <h2 className="mb-2 font-roboto text-[45px] leading-tight font-semibold text-white">
          WELCOME TO ANDS
        </h2>
        <Link to={ROUTES.services.root} className={`${buttonStyles('primary')} mt-5`}>
          Read More
        </Link>
      </VideoBanner>
    </>
  )
}
