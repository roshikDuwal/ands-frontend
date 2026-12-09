export const topBarStyles = {
  wrapper: 'flex w-full justify-end max-[389px]:hidden',
  // On large screens a skewed copy of the gradient extends the bar to the left, giving it a slanted edge
  bar: [
    'relative mb-4 flex w-full flex-wrap items-center justify-center gap-x-2 bg-linear-to-r from-topbar-from to-topbar-to py-0.5',
    'font-roboto text-[11px] font-bold tracking-[1px] text-white min-[436px]:text-sm',
    'lg:w-1/2 lg:before:absolute lg:before:inset-y-0 lg:before:right-2.5 lg:before:w-full lg:before:skew-x-[25deg]',
    'lg:before:bg-linear-to-r lg:before:from-topbar-from lg:before:to-topbar-to',
  ].join(' '),
  item: 'relative z-10 flex items-center gap-1 px-1.5 hover:underline',
  itemIcon: 'hidden size-6 pt-1 sm:block',
  socials: 'relative z-10 flex',
  socialLink: 'block animate-float-up px-2.5',
  socialIcon: 'size-6 pt-1',
} as const
