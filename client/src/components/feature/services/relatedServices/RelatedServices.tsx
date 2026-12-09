import type { ReactNode } from 'react'
import { Link } from '@tanstack/react-router'
import { typography } from '@/components/common/typography'
import { SERVICES_NAV, type NavLinkItem } from '@/constants/navigation.constants'
import { ArrowRightIcon } from '@/icons'

const link = [
  `group flex min-h-11 items-center justify-between gap-3 border-b border-ink/10 py-2 ${typography.small} text-ink transition-colors`,
  'hover:text-brand-teal aria-[current=page]:font-semibold aria-[current=page]:text-brand-teal',
].join(' ')
const arrow =
  'size-4 shrink-0 text-brand-teal opacity-0 transition-[opacity,translate] duration-200 group-hover:translate-x-1 group-hover:opacity-100 motion-reduce:transition-none'

/**
 * Side navigation for service pages: the other services in this category, then the other categories.
 * Lets a visitor compare and move sideways without going back to the overview.
 */
export function RelatedServices({ category }: { category?: NavLinkItem }) {
  const siblings = category?.children?.filter((child) => child.to) ?? []
  const otherCategories = SERVICES_NAV.filter((item) => item.to && item.label !== category?.label)

  return (
    <nav aria-label="Related services" className="space-y-8">
      {category && siblings.length > 0 && (
        <LinkGroup title={`In ${category.label}`}>
          <li>
            <Link to={category.to} className={link} activeOptions={{ exact: true }}>
              Overview
              <ArrowRightIcon className={arrow} aria-hidden />
            </Link>
          </li>
          {siblings.map((child) => (
            <li key={child.label}>
              <Link to={child.to} className={link}>
                {child.label}
                <ArrowRightIcon className={arrow} aria-hidden />
              </Link>
            </li>
          ))}
        </LinkGroup>
      )}

      <LinkGroup title={category ? 'Other services' : 'Our services'}>
        {otherCategories.map((item) => (
          <li key={item.label}>
            <Link to={item.to} className={link}>
              {item.label}
              <ArrowRightIcon className={arrow} aria-hidden />
            </Link>
          </li>
        ))}
      </LinkGroup>
    </nav>
  )
}

function LinkGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <p className={`mb-2 ${typography.eyebrow} text-brand-teal`}>{title}</p>
      <ul className="border-t border-ink/10">{children}</ul>
    </div>
  )
}
