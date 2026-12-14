import { typography } from '../typography/Typography.styles'

export type ButtonVariant = 'primary' | 'secondary' | 'compact' | 'inverse' | 'inverseOutline'

const base = [
  `${typography.label} inline-flex cursor-pointer items-center justify-center gap-2 text-center transition-[background-color,color,border-color,scale] duration-200 ease-out-soft`,
  'focus-visible:outline-2 focus-visible:outline-offset-2',
  'active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 motion-reduce:transition-none',
].join(' ')

/** Focus ring that shows on light backgrounds */
const ringOnLight = 'focus-visible:outline-brand-teal'
/** Focus ring that shows on dark brand panels */
const ringOnDark = 'focus-visible:outline-white'

/** Dark, quiet main action; turns brand teal on hover */
const solid = `border border-ink bg-ink text-white hover:border-brand-teal hover:bg-brand-teal ${ringOnLight}`

const variants: Record<ButtonVariant, string> = {
  /** Main call to action */
  primary: `${solid} rounded-full px-6 py-3.5`,
  /** Second choice next to a primary button */
  secondary: `rounded-full border border-ink/15 bg-white px-6 py-3.5 text-ink hover:border-ink/40 hover:bg-panel ${ringOnLight}`,
  /** Smaller button for the header and forms */
  compact: `${solid} rounded-full px-5 py-2.5`,
  /** Main call to action on a dark brand panel */
  inverse: `rounded-full border border-white bg-white px-6 py-3.5 text-ink hover:border-brand-mint hover:bg-brand-mint ${ringOnDark}`,
  /** Second choice on a dark brand panel */
  inverseOutline: `rounded-full border border-white/30 px-6 py-3.5 text-white hover:border-white hover:bg-white/10 ${ringOnDark}`,
}

export const buttonStyles = (variant: ButtonVariant = 'primary') => `${base} ${variants[variant]}`
