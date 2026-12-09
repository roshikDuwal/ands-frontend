export type ButtonVariant = 'primary' | 'accent'

const base =
  'inline-block cursor-pointer border-none font-roboto transition-colors duration-200 ease-in disabled:cursor-not-allowed disabled:opacity-60'

const variants: Record<ButtonVariant, string> = {
  /** Large blue call-to-action used on video banners */
  primary: 'bg-cta px-[70px] py-[18px] text-[15px] text-white hover:bg-white hover:text-[#939090]',
  /** Rounded orange button used for form submission */
  accent: 'rounded-[10px] bg-brand-orange px-5 py-2 font-semibold text-white hover:brightness-110',
}

export const buttonStyles = (variant: ButtonVariant = 'primary') => `${base} ${variants[variant]}`
