import type { TextareaHTMLAttributes } from 'react'
import { cn } from '@/utils/string/cn'
import { inputStyles } from '../input/Input.styles'

export function Textarea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cn(inputStyles, 'min-h-36 resize-y', className)} {...props} />
}
