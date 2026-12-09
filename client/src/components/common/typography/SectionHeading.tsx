import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '@/utils/string/cn'
import { typography } from './Typography.styles'

interface SectionHeadingProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Short label above the title that tells visitors where they are, e.g. "Audit & Assurance" */
  eyebrow?: string
  title: ReactNode
  /** One- or two-sentence summary under the title */
  lead?: ReactNode
  /** 1 for the page title (one per page), 2 for section titles */
  level?: 1 | 2
  align?: 'left' | 'center'
  /** `inverse` for text on photos, videos and dark panels */
  tone?: 'default' | 'inverse'
}

/**
 * The eyebrow + heading + lead pattern that opens every page and section,
 * so each page starts the same way and visitors always know where they are.
 */
export function SectionHeading({
  eyebrow,
  title,
  lead,
  level = 2,
  align = 'center',
  tone = 'default',
  className,
  ...props
}: SectionHeadingProps) {
  const Heading = level === 1 ? 'h1' : 'h2'
  const inverse = tone === 'inverse'

  return (
    <div
      className={cn(
        'flex flex-col gap-3',
        align === 'center' ? 'items-center text-center' : 'items-start',
        className,
      )}
      {...props}
    >
      {eyebrow && (
        <p className={cn(typography.eyebrow, inverse ? 'text-brand-teal-light' : 'text-brand-teal')}>
          {eyebrow}
        </p>
      )}
      <Heading
        className={cn(level === 1 ? typography.h1 : typography.h2, inverse ? 'text-white' : 'text-ink')}
      >
        {title}
      </Heading>
      {lead && (
        <p className={cn(typography.lead, 'max-w-prose', inverse ? 'text-white/90' : 'text-muted')}>{lead}</p>
      )}
    </div>
  )
}
