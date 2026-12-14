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

const solid = `border border-brand-teal bg-brand-teal text-white hover:border-brand-teal-dark hover:bg-brand-teal-dark ${ringOnLight}`

const variants: Record<ButtonVariant, string> = {
  /** Main call to action */
  primary: `${solid} rounded-md px-7 py-3.5`,
  /** Second choice next to a primary button */
  secondary: `rounded-md border border-brand-teal/40 bg-white px-7 py-3.5 text-brand-teal hover:border-brand-teal hover:bg-brand-teal-light ${ringOnLight}`,
  /** Smaller button for the header and forms */
  compact: `${solid} rounded-md px-5 py-2.5`,
  /** Main call to action on a dark brand panel */
  inverse: `rounded-md border border-white bg-white px-7 py-3.5 text-brand-teal-dark hover:bg-brand-teal-light ${ringOnDark}`,
  /** Second choice on a dark brand panel */
  inverseOutline: `rounded-md border border-white/40 px-7 py-3.5 text-white hover:border-white hover:bg-white/10 ${ringOnDark}`,
}

export const buttonStyles = (variant: ButtonVariant = 'primary') => `${base} ${variants[variant]}`
