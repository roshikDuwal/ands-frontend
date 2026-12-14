import { SectionHeading, typography } from '@/components/common/typography'
import { NextStep } from '@/components/shared/nextStep'
import { PageHero } from '@/components/shared/pageHero'
import { Photo } from '@/components/shared/photo'
import { appConfig } from '@/config/app.config'
import { SHOW_TEAM, TEAM, VALUES } from '@/constants/content/company.constants'
import { HOME_STATS } from '@/constants/content/home.constants'
import { ROUTES } from '@/constants/routes/route.constants'

/**
 * Who the firm is, in order: the promise → the people in one picture → the story → what we stand for →
 * the promise in our own words → the team (once real names are in) → see how we can help.
 */
export function AboutPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Home', to: ROUTES.home }, { label: 'About us' }]}
        // eyebrow="About us"
        title={
          <>
            Do business without the stress. <em>We’ll take care of the numbers.</em>
          </>
        }
        lead={`${appConfig.brandName} provides accounting, auditing, taxation and consulting services, working closely with every client to match our work to their specific needs.`}
      />

      <Story />
      <Values />
      <OurPromise />
      {SHOW_TEAM && <Team />}

      <NextStep
        title={
          <>
            See how we <em>can help.</em>
          </>
        }
        description="From audit and assurance to corporate finance, find the service that fits your business."
        link={{ to: ROUTES.services.root, label: 'Explore our services' }}
      />
    </>
  )
}

function Story() {
  return (
    <section className="section-y">
      <div className="page-container">
        {/* <Photo
          shot="teamGroup"
          priority
          className="aspect-[4/3] w-full rounded-xl sm:aspect-[16/9] lg:aspect-[21/9]"
        /> */}

        <dl className=" grid grid-cols-3 gap-6 border-b border-line pb-10 ">
          {HOME_STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse gap-2">
              <dt className={`${typography.small} text-muted`}>{stat.label}</dt>
              <dd className={`${typography.display} text-ink tabular-nums`}>{stat.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-16 grid gap-10 lg:mt-24 lg:grid-cols-12 lg:gap-16">
          <SectionHeading
            align="left"
            eyebrow="Who we are"
            title={
              <>
                Professionalism, matched to <em>what each client needs.</em>
              </>
            }
            className="lg:col-span-5"
          />
          <div className={`space-y-5 lg:col-span-6 lg:col-start-7 ${typography.body} text-ink`}>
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
          align="left"
          // eyebrow="What we stand for"
          title={
            <>
              The principles behind <em>every engagement.</em>
            </>
          }
          lead="Three commitments that shape how we work with you, from the first conversation onwards."
        />

        {/* Three ruled columns, each opened by a serif number */}
        <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8 lg:mt-20 lg:gap-12">
          {VALUES.map(({ title, description, icon: Icon }, index) => (
            <li key={title} className="reveal border-t border-ink/20 pt-6">
              <div className="flex items-center justify-between">
                <span className="font-serif text-h1 text-brand-teal italic tabular-nums" aria-hidden>
                  {String(index + 1).padStart(2, '0')}
                </span>
                <Icon className="size-6 text-brand-teal" aria-hidden />
              </div>
              <h3 className={`mt-8 ${typography.h3} text-ink`}>{title}</h3>
              <p className={`mt-3 ${typography.body} text-muted`}>{description}</p>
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
          <span className="block font-serif text-display leading-none text-brand-mint/70" aria-hidden>
            “
          </span>
          <blockquote className={`-mt-4 ${typography.h1} text-balance text-white`}>
            Do business with <em className={typography.accent}>no stress.</em> We’ll take care of your
            finances and compliance.
          </blockquote>
          <figcaption className={`mt-8 ${typography.eyebrow} text-brand-mint`}>The ANDS promise</figcaption>
        </figure>
      </div>
    </section>
  )
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('')

function Team() {
  return (
    <section className="section-y">
      <div className="page-container">
        <SectionHeading
          align="left"
          eyebrow="Our people"
          title={
            <>
              The team <em>you’ll work with.</em>
            </>
          }
          lead="Qualified accountants and advisers who take the time to understand your business."
        />

        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-x-6">
          {TEAM.map((member, index) => (
            <li key={`${member.role}-${index}`} className="reveal">
              {/* A portrait when there is one; otherwise the person's initials, never a placeholder */}
              {member.photo ? (
                <Photo
                  shot="portrait"
                  src={member.photo}
                  alt={`${member.name}, ${member.role}`}
                  className="aspect-[4/5] w-full rounded-xl"
                />
              ) : (
                <span
                  className={`grid size-16 place-items-center rounded-full bg-brand-teal-light ${typography.h4} text-brand-teal`}
                  aria-hidden
                >
                  {initials(member.name)}
                </span>
              )}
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
