/**
 * Layout and typography for service pages. Page content is plain HTML (p, h3, h4, ul, li, strong),
 * styled from here so the pages stay free of repeated class names.
 * Text is left-aligned and kept to a readable line length (about 70 characters).
 */
export const serviceArticleStyles = {
  layout: 'page-container grid gap-14 py-10 lg:grid-cols-12 lg:gap-20 lg:py-16',
  main: 'min-w-0 lg:col-span-8',
  prose: [
    'max-w-[70ch] text-ink',
    '[&_p]:mb-5 [&_p]:font-secondary [&_p]:text-body',
    // The opening paragraph reads as a summary
    '[&>p:first-child]:text-lead [&>p:first-child]:text-muted',
    '[&_strong]:font-medium',
    // Section titles: a hairline above each one, like chapters
    '[&_h3]:mt-14 [&_h3]:mb-5 [&_h3]:border-t [&_h3]:border-line [&_h3]:pt-10 [&_h3]:font-primary [&_h3]:text-h2',
    '[&_h4]:mt-6 [&_h4]:mb-1 [&_h4]:font-primary [&_h4]:text-h4 [&_h4]:text-ink',
    // Lists: a short teal dash instead of a bullet
    '[&_ul]:mb-6 [&_ul]:space-y-2.5 [&_ul]:font-secondary [&_ul]:text-body',
    '[&_ul>li]:relative [&_ul>li]:pl-7',
    "[&_ul>li]:before:absolute [&_ul>li]:before:top-[0.8em] [&_ul>li]:before:left-0 [&_ul>li]:before:h-px [&_ul>li]:before:w-4 [&_ul>li]:before:bg-brand-teal [&_ul>li]:before:content-['']",
    '[&_ul_ul]:mt-3 [&_ul_ul]:mb-3',
    // Numbered steps: serif-italic numbers in the brand teal
    '[&_ol]:mb-6 [&_ol]:list-decimal [&_ol]:space-y-2.5 [&_ol]:pl-6 [&_ol]:font-secondary [&_ol]:text-body',
    '[&_ol>li]:pl-2 [&_ol>li]:marker:font-serif [&_ol>li]:marker:text-lead [&_ol>li]:marker:text-brand-teal [&_ol>li]:marker:italic',
  ].join(' '),
  aside: 'lg:col-span-4',
  // Stays in view while reading long pages; clears the sticky header
  asideInner: 'space-y-12 lg:sticky lg:top-28',
} as const
