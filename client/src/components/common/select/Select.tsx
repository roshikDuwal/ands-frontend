import type { SelectHTMLAttributes } from 'react'
import { ChevronDownIcon } from '@/icons'
import { cn } from '@/utils/string/cn'
import { inputStyles } from '../input/Input.styles'

/** Native select (best on phones: it opens the system picker) styled like the other fields */
export function Select({ className, children, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="relative">
      <select className={cn(inputStyles, 'cursor-pointer appearance-none pr-11', className)} {...props}>
        {children}
      </select>
      <ChevronDownIcon
        className="pointer-events-none absolute top-1/2 right-3.5 size-5 -translate-y-1/2 text-muted"
        aria-hidden
      />
    </div>
  )
}
