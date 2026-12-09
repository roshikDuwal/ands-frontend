import { Link } from '@tanstack/react-router'
import { ROUTES } from '@/constants/routes/route.constants'

export function NotFoundPage() {
  return (
    <section className="flex flex-col items-center gap-4 px-4 py-20 text-center">
      <h1 className="text-[2.5rem] leading-tight font-medium">OOPS, PAGE NOT FOUND!!!</h1>
      <Link to={ROUTES.home} className="font-roboto text-link hover:underline">
        Back to the home page
      </Link>
    </section>
  )
}
