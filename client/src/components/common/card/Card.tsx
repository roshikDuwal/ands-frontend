import type { HTMLAttributes } from 'react'
import { cn } from '@/utils/string/cn'
import { cardStyles, type CardStyleOptions } from './Card.styles'

type CardElement = 'div' | 'article' | 'section' | 'aside' | 'dl'

interface CardProps extends HTMLAttributes<HTMLElement>, CardStyleOptions {
  /** The element to render: pick the one that fits the content (an `article` for a self-contained item) */
  as?: CardElement
}

/** A rounded surface that groups related content. For links, use `cardStyles()` on the link instead. */
export function Card({ as: Element = 'div', variant, padding, hover, className, ...props }: CardProps) {
  return <Element className={cn(cardStyles({ variant, padding, hover }), className)} {...props} />
}
