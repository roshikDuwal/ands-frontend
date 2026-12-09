import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'
import heroTogether from '@/assets/images/image.webp'
import heroMoves from '@/assets/images/scrollimg1.webp'
import { heroSliderStyles as s } from './HeroSlider.styles'

const SLIDES = [
  { image: heroTogether, headline: 'Together', tagline: 'We Grow' },
  { image: heroMoves, headline: 'Do What', tagline: 'Moves You' },
]

/** Full-height vertical hero carousel; captions animate in each time a slide becomes active. */
export function HeroSlider() {
  return (
    <section className={s.section} aria-label="Highlights">
      <Swiper
        className={s.swiper}
        direction="vertical"
        slidesPerView={1}
        modules={[Autoplay]}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
      >
        {SLIDES.map((slide) => (
          <SwiperSlide key={slide.headline} className={s.slide}>
            <img src={slide.image} alt="" className={s.image} />
            <div className={s.caption}>
              <p className={s.headline}>{slide.headline}</p>
              <p className={s.tagline}>{slide.tagline}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  )
}
