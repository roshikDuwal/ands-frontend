export type CardVariant = 'outlined' | 'muted' | 'tinted' | 'inverse'
export type CardPadding = 'none' | 'sm' | 'md' | 'lg' | 'xl'
export type CardHover = 'none' | 'highlight' | 'lift'

export interface CardStyleOptions {
  variant?: CardVariant
  padding?: CardPadding
  /** `highlight` tints the border on hover; `lift` also raises the card, for cards that are links */
  hover?: CardHover
}

const variants: Record<CardVariant, string> = {
  /** White card with a hairline border: the default for content in a grid */
  outlined: 'border border-ink/10 bg-white',
  /** Soft grey panel for supporting details */
  muted: 'bg-panel',
  /** Light brand tint, e.g. success messages */
  tinted: 'bg-brand-teal-light',
  /** Dark brand panel with white text */
  inverse: 'bg-brand-teal-dark text-white',
}

const paddings: Record<CardPadding, string> = {
  none: '',
  sm: 'p-4 sm:p-6',
  md: 'p-6',
  lg: 'p-6 lg:p-8',
  xl: 'p-6 sm:p-8 lg:p-10',
}

const shadow = 'hover:border-brand-teal/30 hover:shadow-[0_20px_40px_-24px_rgb(27_94_107/0.45)]'

const hovers: Record<CardHover, string> = {
  none: '',
  highlight: `transition-[border-color,box-shadow] duration-300 ${shadow} motion-reduce:transition-none`,
  lift: [
    `transition-[translate,border-color,box-shadow,scale] duration-300 ease-out-soft hover:-translate-y-1 ${shadow}`,
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-teal',
    'active:scale-[0.98] motion-reduce:transition-none',
  ].join(' '),
}

/** Card classes, for elements that can't be a <Card>, such as router links: `<Link className={cardStyles({ hover: 'lift' })}>` */
export const cardStyles = ({ variant = 'outlined', padding = 'md', hover = 'none' }: CardStyleOptions = {}) =>
  ['rounded-2xl', variants[variant], paddings[padding], hovers[hover]].filter(Boolean).join(' ')
