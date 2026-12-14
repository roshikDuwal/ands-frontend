import { typography } from '@/components/common/typography/Typography.styles'

/** Shared timing for header motion; `motion-reduce` turns it off for visitors who ask for less motion */
const motion = 'duration-300 ease-out-soft motion-reduce:transition-none'

export const headerStyles = {
  header: `sticky top-0 z-40 w-full border-b bg-white/95 backdrop-blur-md transition-[translate,box-shadow,border-color] ${motion} focus-within:translate-y-0`,
  headerTop: 'border-transparent',
  headerScrolled: 'border-ink/10 shadow-[0_10px_30px_-20px_rgb(0_0_0/0.35)]',
  headerHidden: '-translate-y-full',

  row: `page-container flex h-16 items-center justify-between gap-6 transition-[height] ${motion}`,
  rowTop: 'lg:h-20',
  rowScrolled: 'lg:h-16',

  logoLink:
    'shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-teal',
  logo: `h-11 w-auto transition-[height] ${motion}`,
  logoTop: 'lg:h-14',
  logoScrolled: 'lg:h-11',

  actions: 'flex items-center gap-2',
  cta: 'hidden lg:block',
  iconButton:
    'grid size-11 place-items-center rounded-full text-ink transition-colors hover:bg-brand-teal-light hover:text-brand-teal active:scale-95 lg:hidden',
  icon: 'size-6',
} as const

/** Contact strip above the header on large screens */
export const utilityBarStyles = {
  bar: `hidden bg-brand-teal-dark text-white lg:block`,
  inner: `page-container flex items-center justify-between gap-6 py-2 ${typography.caption}`,
  group: 'flex items-center gap-6',
  item: 'flex items-center gap-1.5 text-white/80',
  link: 'flex items-center gap-1.5 text-white/80 transition-colors hover:text-white',
  icon: 'size-4 shrink-0',
  social:
    'grid size-7 place-items-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white',
} as const

/**
 * Top-level link: a teal underline grows from the left on hover and stays under the current page.
 * TanStack Router marks the current page's link with aria-current="page"; the Services button uses data-active.
 */
const navLink = [
  `relative flex items-center gap-1 py-2 ${typography.label} text-ink transition-colors hover:text-brand-teal`,
  'aria-[current=page]:text-brand-teal data-active:text-brand-teal',
  'after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-brand-teal',
  'after:transition-transform after:duration-300 after:ease-out-soft motion-reduce:after:transition-none',
  'hover:after:scale-x-100 aria-[current=page]:after:scale-x-100 data-active:after:scale-x-100',
].join(' ')

export const desktopNavStyles = {
  nav: 'hidden lg:block',
  list: 'flex items-center gap-6 xl:gap-8',
  link: navLink,
  chevron: `size-5 transition-transform ${motion}`,
  chevronOpen: 'rotate-180',

  // Mega menu: one column per service category, so every service is one click away
  panel: `absolute inset-x-0 top-full border-t border-ink/10 bg-white shadow-[0_30px_40px_-30px_rgb(0_0_0/0.35)] transition-[opacity,translate,visibility] ${motion}`,
  panelOpen: 'visible translate-y-0 opacity-100',
  panelClosed: 'invisible -translate-y-2 opacity-0',
  panelInner: 'page-container grid grid-cols-[minmax(0,1fr)_minmax(0,3fr)] gap-12 py-10',
  intro: 'flex flex-col items-start gap-3 border-r border-ink/10 pr-10',
  introTitle: `${typography.h3} text-ink`,
  allLink: `group mt-2 inline-flex items-center gap-2 ${typography.label} text-brand-teal`,
  allArrow: `size-4 transition-transform group-hover:translate-x-1 ${motion}`,
  groups: 'grid grid-cols-3 gap-x-8 gap-y-8',
  categoryLink: `${typography.h4} text-ink transition-colors hover:text-brand-teal aria-[current=page]:text-brand-teal`,
  categoryText: `${typography.h4} text-muted`,
  categoryDescription: `mt-1 ${typography.small} text-muted`,
  childList: 'mt-3 space-y-2 border-l border-ink/10 pl-3',
  childLink: `${typography.small} font-medium text-ink transition-colors hover:text-brand-teal aria-[current=page]:text-brand-teal`,
  childDisabled: `${typography.small} text-muted`,
  soon: `ml-2 inline-block rounded-full bg-brand-teal-light px-2 py-0.5 align-middle ${typography.caption} font-medium text-brand-teal`,
} as const

export const mobileNavStyles = {
  toggle: headerStyles.iconButton,
  icon: 'size-6',

  // Native <dialog>: focus is trapped inside, Escape closes it and focus returns to the menu button
  dialog: [
    'fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-none bg-white p-0 text-ink sm:max-w-sm',
    'translate-x-full open:translate-x-0 starting:open:translate-x-full',
    `transition-[translate,overlay,display] transition-discrete ${motion}`,
    'backdrop:bg-ink/0 open:backdrop:bg-ink/50 starting:open:backdrop:bg-ink/0',
    'backdrop:transition-[background-color,overlay,display] backdrop:transition-discrete backdrop:duration-300',
  ].join(' '),
  panel: 'flex h-full flex-col',
  top: 'flex h-16 shrink-0 items-center justify-between border-b border-ink/10 px-4 sm:px-6',
  title: `${typography.eyebrow} text-brand-teal`,
  close:
    'grid size-11 place-items-center rounded-full transition-colors hover:bg-brand-teal-light hover:text-brand-teal active:scale-95',

  body: 'flex-1 overflow-y-auto px-4 py-6 sm:px-6',
  mainList: 'space-y-0.5',
  // Large tap targets (at least 48px tall) with a teal bar marking the current page
  mainLink: [
    `flex min-h-11 items-center border-l-2 border-transparent pl-3 font-primary text-small font-semibold text-ink transition-colors`,
    'hover:text-brand-teal aria-[current=page]:border-brand-teal aria-[current=page]:text-brand-teal',
  ].join(' '),

  // Contact actions stay pinned at the bottom, within thumb reach
  footer:
    'shrink-0 border-t border-ink/10 bg-brand-teal-light px-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-6',
  actions: 'grid grid-cols-3 gap-2',
  action: `flex flex-col items-center gap-1 rounded-lg bg-white py-3 ${typography.caption} font-semibold text-brand-teal shadow-sm transition active:scale-95`,
  actionIcon: 'size-6',
  meta: `mt-3 flex flex-col gap-1 ${typography.caption} text-muted`,
  metaRow: 'flex items-center gap-1.5',
  metaIcon: 'size-4 shrink-0 text-brand-teal',
  metaLink: 'font-semibold text-brand-teal underline-offset-2 hover:underline',
} as const
