import { Link } from '@tanstack/react-router'
import { typography } from '@/components/common/typography'
import { cn } from '@/utils/string/cn'

export interface Crumb {
  label: string
  /** Omit for the current page */
  to?: string
}

/** "Home / Services / Audit & Assurance": shows where the page sits and gives a one-tap way back up. */
export function Breadcrumbs({ items, className }: { items: Crumb[]; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className={cn('flex flex-wrap items-center gap-x-2 gap-y-1', typography.small)}>
        {items.map((item, index) => {
          const isLast = index === items.length - 1
          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-2">
              {item.to && !isLast ? (
                <Link
                  to={item.to}
                  className="text-muted underline-offset-4 transition-colors hover:text-brand-teal hover:underline"
                >
                  {item.label}
                </Link>
              ) : (
                <span aria-current="page" className="font-medium text-ink">
                  {item.label}
                </span>
              )}
              {!isLast && (
                <span className="text-muted/50" aria-hidden>
                  /
                </span>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
