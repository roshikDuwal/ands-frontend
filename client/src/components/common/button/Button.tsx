import type { ButtonHTMLAttributes } from 'react'
import { cn } from '@/utils/string/cn'
import { buttonStyles, type ButtonVariant } from './Button.styles'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
}

export function Button({ variant = 'primary', className, type = 'button', ...props }: ButtonProps) {
  return <button type={type} className={cn(buttonStyles(variant), className)} {...props} />
}
