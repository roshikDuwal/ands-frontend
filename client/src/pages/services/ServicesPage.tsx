import servicesPoster from '@/assets/images/video-poster.webp'
import servicesVideo from '@/assets/videos/video.mp4'
import { ServiceCard } from '@/components/feature/services/serviceCard'
import { VideoBanner } from '@/components/shared/videoBanner'
import { SERVICE_CATEGORIES } from '@/constants/content/services.constants'
import { useScrollAnimations } from '@/hooks/common/useScrollAnimations'

export function ServicesPage() {
  useScrollAnimations()

  return (
    <>
      <VideoBanner src={servicesVideo} poster={servicesPoster} loading="eager" heightClassName="h-[60vh]">
        <h1
          data-aos="fade-up"
          data-aos-duration="2000"
          className="mb-2 font-roboto text-[32px] leading-tight font-semibold text-white sm:text-[45px]"
        >
          OUR RANGE OF SERVICES
        </h1>
        <p
          data-aos="fade-up"
          data-aos-duration="2000"
          className="px-6 text-center font-roboto text-[15px] leading-[26px] text-white sm:px-[50px]"
        >
          Whether serving public sector organizations, owner managed businesses, private individuals or listed
          companies with overseas operations, our goal is to help our clients achieve their ambitions.
        </p>
      </VideoBanner>

      <section className="w-full px-2.5 pt-[50px] text-center tracking-[1px]">
        <p className="mb-4">
          ANDS. provides a range of accountancy and business advisory services to assist you with a full
          spectrum of advice from compliance to facilitating growth.
        </p>
        <div className="flex w-full justify-center">
          <div className="flex w-full flex-wrap items-start justify-start lg:w-[70%]">
            {SERVICE_CATEGORIES.map((service) => (
              <ServiceCard key={service.title} service={service} layout="grid" />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
