/**
 * Layout and typography for service pages. Page content is plain HTML (p, h3, h4, ul, li, strong),
 * styled from here so the pages stay free of repeated class names.
 * Text is left-aligned and kept to a readable line length (about 70 characters).
 */
export const serviceArticleStyles = {
  layout: 'page-container grid gap-12 py-12 lg:grid-cols-12 lg:gap-16 lg:py-16',
  main: 'min-w-0 lg:col-span-8',
  prose: [
    'max-w-[70ch] text-ink',
    '[&_p]:mb-5 [&_p]:font-secondary [&_p]:text-body',
    // The opening paragraph reads as a summary
    '[&>p:first-child]:text-lead [&>p:first-child]:text-muted',
    '[&_strong]:font-semibold',
    '[&_h3]:mt-12 [&_h3]:mb-4 [&_h3]:font-primary [&_h3]:text-h3',
    '[&_h4]:mt-5 [&_h4]:mb-1 [&_h4]:font-primary [&_h4]:text-h4 [&_h4]:text-brand-teal',
    '[&_ul]:mb-5 [&_ul]:space-y-2 [&_ul]:pl-5 [&_ul]:font-secondary [&_ul]:text-body',
    '[&_ul]:list-[square] [&_li]:pl-1 [&_li]:marker:text-brand-teal',
    '[&_ul_ul]:mt-2 [&_ul_ul]:mb-3 [&_ul_ul]:list-[circle]',
  ].join(' '),
  aside: 'lg:col-span-4',
  // Stays in view while reading long pages; clears the sticky header
  asideInner: 'space-y-10 lg:sticky lg:top-24',
} as const
