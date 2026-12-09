export const footerStyles = {
  footer: 'flex w-full flex-col items-center bg-footer pt-10 text-white',
  divider: 'm-5 h-px w-4/5 bg-footer-muted',
  columns: 'flex w-4/5 flex-wrap justify-center p-2.5 xl:flex-nowrap',
  column: 'w-full p-2.5 text-justify sm:w-1/2 xl:w-1/4',
  heading: 'mb-2 font-roboto text-[23px] leading-7 font-semibold tracking-[1px]',
  subheading: 'font-raleway text-xl leading-[27px] font-semibold',
  detailList: 'mb-2 font-roboto text-base font-medium text-footer-muted',
  linkGrid: 'grid grid-cols-1 sm:grid-cols-2',
  linkItem: 'mb-4 font-roboto',
  link: 'text-base font-medium text-footer-muted transition-all duration-200 ease-in hover:font-semibold hover:text-white hover:underline',
  copyright: 'w-4/5 p-2.5 text-center font-roboto text-sm leading-[26px] font-medium text-footer-muted',
} as const
