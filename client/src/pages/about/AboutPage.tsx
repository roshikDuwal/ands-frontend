import { Card } from '@/components/common/card'
import { SectionHeading, typography } from '@/components/common/typography'
import { NextStep } from '@/components/shared/nextStep'
import { PageHero } from '@/components/shared/pageHero'
import { Photo } from '@/components/shared/photo'
import { appConfig } from '@/config/app.config'
import { TEAM, VALUES } from '@/constants/content/company.constants'
import { HOME_STATS } from '@/constants/content/home.constants'
import { ROUTES } from '@/constants/routes/route.constants'

/**
 * Who the firm is, in order: the promise → the people in one picture → the story →
 * what we stand for → the promise in our own words → the team → see how we can help.
 */
export function AboutPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Home', to: ROUTES.home }, { label: 'About us' }]}
        eyebrow="About us"
        title="Do business without the stress. We’ll take care of the numbers."
        lead={`${appConfig.brandName} provides accounting, auditing, taxation and consulting services, working closely with every client to match our work to their specific needs.`}
      />

      <Story />
      <Values />
      <OurPromise />
      <Team />

      <NextStep
        title="See how we can help"
        description="From audit and assurance to corporate finance, find the service that fits your business."
        to={ROUTES.services.root}
        cta="Explore our services"
      />
    </>
  )
}

function Story() {
  return (
    <section className="section-y">
      <div className="page-container">
        <Photo
          shot="teamGroup"
          priority
          className="aspect-[4/3] w-full rounded-2xl sm:aspect-[16/9] lg:aspect-[21/9]"
        />

        <dl className="mt-8 grid grid-cols-3 gap-4 border-b border-ink/10 pb-8 lg:mt-10">
          {HOME_STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse gap-1">
              <dt className={`${typography.small} text-muted`}>{stat.label}</dt>
              <dd className={`${typography.h2} text-brand-teal tabular-nums`}>{stat.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-16">
          <SectionHeading
            align="left"
            eyebrow="Who we are"
            title="Professionalism, matched to what each client needs"
            className="lg:col-span-5"
          />
          <div className={`space-y-5 lg:col-span-7 ${typography.body} text-ink`}>
            <p className={`${typography.lead} text-muted`}>
              Professionalism in service is what the firm strives for. We are a group of people capable of
              dealing with the actual needs of our clients.
            </p>
            <p>
              The combination of the firm’s expertise, high standards of service, the experience of a
              specialised team and the energy of each member of staff is reflected in the firm’s performance.
            </p>
            <p>
              We believe it is extremely important to keep learning, so we continually improve our knowledge
              and technical expertise, and combine careful research with the most effective tools available
              today.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Values() {
  return (
    <section className="bg-panel section-y">
      <div className="page-container">
        <SectionHeading
          eyebrow="What we stand for"
          title="The principles behind every engagement"
          lead="Three commitments that shape how we work with you, from the first conversation onwards."
        />

        <ol className="mt-10 grid gap-4 md:grid-cols-3 lg:gap-6">
          {VALUES.map(({ title, description, icon: Icon }, index) => (
            <li key={title} className="reveal">
              <Card as="article" padding="lg" className="flex h-full flex-col">
                <div className="flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-xl bg-brand-teal-light text-brand-teal">
                    <Icon className="size-6" aria-hidden />
                  </span>
                  <span className={`${typography.eyebrow} text-muted tabular-nums`} aria-hidden>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className={`mt-6 ${typography.h3} text-ink`}>{title}</h3>
                <p className={`mt-2 ${typography.body} text-muted`}>{description}</p>
              </Card>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/** The firm's own promise, given room to breathe */
function OurPromise() {
  return (
    <section className="bg-brand-teal-dark section-y text-white">
      <div className="page-container">
        <figure className="mx-auto max-w-4xl reveal text-center">
          <span className="block font-primary text-display leading-none text-brand-teal-light/60" aria-hidden>
            “
          </span>
          <blockquote className={`-mt-4 ${typography.h1} text-balance text-white`}>
            Do business with no stress. We’ll take care of your finances and compliance.
          </blockquote>
          <figcaption className={`mt-6 ${typography.eyebrow} text-brand-teal-light`}>
            The ANDS promise
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

function Team() {
  return (
    <section className="section-y">
      <div className="page-container">
        <SectionHeading
          align="left"
          eyebrow="Our people"
          title="The team you’ll work with"
          lead="Qualified accountants and advisers who take the time to understand your business."
        />

        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-x-6">
          {TEAM.map((member, index) => (
            <li key={`${member.role}-${index}`} className="reveal">
              <Photo
                shot="portrait"
                src={member.photo}
                alt={`${member.name}, ${member.role}`}
                labelled={false}
                className="aspect-[4/5] w-full rounded-2xl"
              />
              <h3 className={`mt-4 ${typography.h4} text-ink`}>{member.name}</h3>
              <p className={`mt-0.5 ${typography.small} text-brand-teal`}>{member.role}</p>
              {member.credentials && (
                <p className={`${typography.caption} text-muted`}>{member.credentials}</p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
