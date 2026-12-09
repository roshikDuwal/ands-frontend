const captionSize = 'text-[40px] leading-[1.1] sm:text-[45px] md:text-[55px] lg:text-[65px] lg:leading-[68px]'

export const heroSliderStyles = {
  section: 'relative h-[80vh] w-full font-raleway uppercase',
  swiper: 'size-full',
  slide: 'relative isolate flex items-center bg-white',
  image: 'absolute inset-0 -z-10 size-full object-cover',
  caption: 'w-[90%] text-right md:w-4/5 xl:w-3/4',
  headline: `pr-[12%] font-extrabold text-white ${captionSize} [.swiper-slide-active_&]:animate-caption-x`,
  tagline: `font-bold text-brand-purple ${captionSize} [.swiper-slide-active_&]:animate-caption-y`,
} as const
