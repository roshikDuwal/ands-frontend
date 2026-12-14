import { Link } from '@tanstack/react-router'
import { buttonStyles } from '@/components/common/button'
import { SectionHeading } from '@/components/common/typography'
import { ROUTES } from '@/constants/routes/route.constants'

export function NotFoundPage() {
  return (
    <section className="page-container flex flex-col items-center gap-10 section-y">
      <SectionHeading
        level={1}
        eyebrow="Error 404"
        title={
          <>
            Page <em>not found.</em>
          </>
        }
        lead="The page you’re looking for doesn’t exist or has moved."
      />
      <Link to={ROUTES.home} className={buttonStyles('primary')}>
        Back to the home page
      </Link>
    </section>
  )
}
