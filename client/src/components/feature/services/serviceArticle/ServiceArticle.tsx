import type { ReactNode } from 'react'
import { serviceArticleStyles as s } from './ServiceArticle.styles'

interface ServiceArticleProps {
  title: string
  children?: ReactNode
}

/** Page wrapper for a service write-up: centred title followed by formatted body content. */
export function ServiceArticle({ title, children }: ServiceArticleProps) {
  return (
    <section className={s.section}>
      <div className={s.container}>
        <h1 className={s.title}>{title}</h1>
        {children}
      </div>
    </section>
  )
}
