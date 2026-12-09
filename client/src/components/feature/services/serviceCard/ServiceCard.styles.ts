export type ServiceCardLayout = 'grid' | 'list'

export const serviceCardStyles = {
  card: {
    /** Services landing page: fixed-width cards that wrap into columns */
    grid: 'flex w-full flex-col items-center sm:w-[400px] sm:mx-5',
    /** Category and clients pages: full-width stacked cards */
    list: 'flex w-full flex-col items-center',
  },
  body: 'mx-2.5 flex w-full flex-col text-justify',
  title: {
    grid: 'mb-2 text-start font-raleway text-xl leading-7 font-bold',
    list: 'mb-2 text-start font-raleway text-[23px] leading-7 font-semibold',
  },
  description: 'mb-4 font-roboto text-[15px] leading-[26px] font-medium',
  readMore:
    'ml-1 font-medium whitespace-nowrap text-link hover:font-semibold hover:text-black hover:underline',
} as const
