import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination } from 'swiper/modules'
import background from '@/assets/images/background.webp'
import sideImage from '@/assets/images/section2.webp'
import { IdeaIcon, NewsIcon, SettingsIcon } from '@/icons'

const HIGHLIGHTS = [
  {
    icon: IdeaIcon,
    title: 'Internal Audit Services',
    description:
      'We apply a structured approach to help you assess your risk and improve your risk management capabilities. The firm with a deep understanding of the requirements and compliance needs of highly regulated clients, our dedicated professionals employ best practice methodologies in our Internal Audit.',
  },
  {
    icon: NewsIcon,
    title: 'Statutory Financial Compliance',
    description:
      'There will frequently be several facets to every tax decision. To see how the questions around tax all fit together, ask ANDS. We have experience, knowledge and understanding of taxation and appreciate the needs of both business and personal clients.',
  },
  {
    icon: SettingsIcon,
    title: 'Attestation Services',
    description:
      'You don’t need consultants to tell you what you’re trying to accomplish or why. You need help figuring out how to get there. Whether you need to streamline operations, integrate acquisitions, perform investigations, convert to new systems or more.',
  },
]

export function HighlightsSlider() {
  return (
    <section className="relative isolate my-20 flex w-full flex-col text-center lg:flex-row">
      {/* Full background on small screens; a soft, blurred panel behind the content on large ones */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-cover bg-center bg-no-repeat lg:right-[5%] lg:bottom-1/4 lg:opacity-60 lg:blur-[2px]"
        style={{ backgroundImage: `url(${background})` }}
      />

      <div className="w-full lg:w-1/2">
        <img src={sideImage} alt="" className="h-[400px] w-full object-cover lg:h-auto" loading="lazy" />
      </div>

      <div className="flex w-full flex-col pt-5 tracking-[1px] lg:w-1/2 lg:pt-0">
        <h2
          data-aos="fade-up"
          className="mb-[30px] flex items-center justify-center font-raleway text-2xl font-black sm:text-[2rem] lg:min-h-[20%]"
        >
          Doing the right thing, at the right time.
        </h2>
        <div data-aos="zoom-in" className="w-full px-5">
          <Swiper spaceBetween={50} slidesPerView={1} pagination={{ clickable: true }} modules={[Pagination]}>
            {HIGHLIGHTS.map(({ icon: Icon, title, description }) => (
              <SwiperSlide key={title} className="cursor-grab pb-10">
                <div className="mb-2.5 flex items-center justify-center">
                  <Icon className="size-[70px] lg:size-[100px]" aria-hidden />
                </div>
                <h3 className="mb-2 font-raleway text-[19px] leading-7 font-black sm:text-[22px]">{title}</h3>
                <p className="font-roboto text-[15px] leading-7 font-medium sm:text-base">{description}</p>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  )
}
