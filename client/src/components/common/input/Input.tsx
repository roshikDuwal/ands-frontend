import type { InputHTMLAttributes } from 'react'
import { cn } from '@/utils/string/cn'
import { inputStyles } from './Input.styles'

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(inputStyles, className)} {...props} />
}
