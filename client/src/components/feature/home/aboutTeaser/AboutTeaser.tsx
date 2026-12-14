import { Link } from '@tanstack/react-router'
import { SectionHeading, typography } from '@/components/common/typography'
import { Photo } from '@/components/shared/photo'
import { VALUES } from '@/constants/content/company.constants'
import { ROUTES } from '@/constants/routes/route.constants'
import { ArrowRightIcon, CheckIcon } from '@/icons'

/** The people behind the work: real team photo, what they stand for, and a path to the About page. */
export function AboutTeaser() {
  return (
    <section className="section-y">
      <div className="page-container grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="grid reveal grid-cols-5 gap-4 lg:order-first">
          <Photo
            shot="teamAtWork"
            className="col-span-5 aspect-[4/3] w-full rounded-xl sm:col-span-3 sm:aspect-[3/4]"
          />
          {/* Supporting photos only where there is room for them */}
          <div className="col-span-2 hidden flex-col gap-4 pt-10 sm:flex">
            <Photo shot="clientMeeting" className="aspect-square w-full rounded-xl" />
            <Photo shot="workDetail" className="aspect-[3/4] w-full rounded-xl" />
          </div>
        </div>

        <div className="order-first lg:order-last">
          <SectionHeading
            align="left"
            // eyebrow="Who we are"
            title={
              <>
                A team that treats your business <em>like its own.</em>
              </>
            }
            lead="We combine the firm’s expertise and high standards with a specialised team that takes the time to understand what each client actually needs."
          />

          <ul className="mt-8 space-y-4">
            {VALUES.map((value) => (
              <li key={value.title} className={`flex gap-3 ${typography.body} text-ink`}>
                <CheckIcon className="mt-0.5 size-6 shrink-0 text-brand-teal" aria-hidden />
                {value.summary}
              </li>
            ))}
          </ul>

          <Link
            to={ROUTES.about}
            className={`group mt-10 inline-flex items-center gap-2 ${typography.label} text-ink hover:text-brand-teal`}
          >
            More about us
            <ArrowRightIcon
              className="size-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
              aria-hidden
            />
          </Link>
        </div>
      </div>
    </section>
  )
}
