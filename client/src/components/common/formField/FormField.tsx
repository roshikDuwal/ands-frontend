import type { ReactNode } from 'react'
import { typography } from '@/components/common/typography'
import { cn } from '@/utils/string/cn'

/** Props to spread on the field so its label, hint and error are announced by screen readers */
export interface FieldA11yProps {
  id: string
  'aria-invalid': boolean
  'aria-describedby'?: string
}

interface FormFieldProps {
  id: string
  label: string
  /** Help shown under the label, before the visitor types */
  hint?: string
  error?: string
  className?: string
  children: (field: FieldA11yProps) => ReactNode
}

/** A visible label, optional hint, the field itself and its error message, wired together. */
export function FormField({ id, label, hint, error, className, children }: FormFieldProps) {
  const hintId = hint ? `${id}-hint` : undefined
  const errorId = error ? `${id}-error` : undefined
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label htmlFor={id} className={`${typography.small} font-semibold text-ink`}>
        {label}
      </label>
      {hint && (
        <p id={hintId} className={`${typography.caption} text-muted`}>
          {hint}
        </p>
      )}
      {children({ id, 'aria-invalid': Boolean(error), 'aria-describedby': describedBy })}
      {error && (
        <p
          id={errorId}
          className={`flex items-center gap-1.5 ${typography.small} animate-fade-in text-danger motion-reduce:animate-none`}
        >
          <span aria-hidden>!</span>
          {error}
        </p>
      )}
    </div>
  )
}
