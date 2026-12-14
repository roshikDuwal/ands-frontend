import { typography } from '@/components/common/typography/Typography.styles'

export const footerStyles = {
  footer: 'w-full bg-ink text-white',
  // Three equal columns on large screens: brand and contact, Services, Company
  inner: 'page-container grid gap-12 py-14 lg:grid-cols-3 lg:gap-8 lg:py-16',

  // Brand and contact come first: on a phone, how to reach the firm matters more than the sitemap
  brand: 'lg:col-span-1',
  wordmark:
    'inline-flex flex-col rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white',
  wordmarkName: `${typography.h2} lowercase text-white`,
  wordmarkSub: `${typography.eyebrow} text-brand-mint`,
  tagline: `mt-4 max-w-sm ${typography.body} text-white/75`,
  contactList: `mt-6 space-y-3 ${typography.small}`,
  contactItem: 'flex items-start gap-3',
  contactIcon: 'mt-0.5 size-5 shrink-0 text-brand-mint',
  contactLink: 'text-white/90 underline-offset-4 transition-colors hover:text-white hover:underline',
  contactText: 'text-white/75',

  // Two link columns side by side on phones; on large screens they fill the last two grid columns
  linkColumns: 'grid grid-cols-2 gap-8 lg:col-span-2',
  // Used by the hidden Resources column
  resources: 'lg:col-span-3',
  heading: `mb-4 ${typography.eyebrow} text-white/50`,
  group: 'mt-6 first-of-type:mt-0',
  subheading: `mb-3 ${typography.caption} font-semibold text-white/60`,
  list: 'space-y-3',
  resourceList: 'grid grid-cols-2 gap-x-6 gap-y-3 lg:grid-cols-1',
  link: `group inline-flex items-center gap-1 ${typography.small} text-white/75 transition-colors hover:text-white aria-[current=page]:text-white`,
  externalIcon:
    'size-3.5 opacity-60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100 motion-reduce:transition-none',

  bottom: 'border-t border-white/10',
  bottomInner: `page-container flex flex-col gap-4 py-6 md:flex-row md:items-center md:justify-between ${typography.caption} text-white/60`,
  legal: 'flex flex-col gap-1 sm:flex-row sm:gap-3',
  socials: 'flex items-center gap-2',
  social:
    'grid size-10 place-items-center rounded-full bg-white/5 text-white/80 transition-colors hover:bg-white/15 hover:text-white',
  socialIcon: 'size-5',
} as const
