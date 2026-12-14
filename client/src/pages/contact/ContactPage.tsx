import { buttonStyles } from '@/components/common/button'
import { SectionHeading, typography } from '@/components/common/typography'
import { ContactForm } from '@/components/feature/contact/contactForm'
import { OfficeInfo } from '@/components/feature/contact/officeInfo'
import { ComplianceCheckButton } from '@/components/shared/complianceCheckButton'
import { PageHero } from '@/components/shared/pageHero'
import { appConfig } from '@/config/app.config'
import { CALL_US, COMPLIANCE_CHECK } from '@/constants/content/cta.constants'
import { ROUTES } from '@/constants/routes/route.constants'

export function ContactPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Home', to: ROUTES.home }, { label: 'Contact' }]}
        eyebrow="Contact us"
        title={
          <>
            Let’s talk about <em>your business.</em>
          </>
        }
        lead="The quickest way to start is a free 15-minute compliance check on WhatsApp. Small businesses and individuals are welcome, and no question is too basic."
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <ComplianceCheckButton />
          <a href={CALL_US.href} className={buttonStyles('secondary')}>
            {CALL_US.label}
          </a>
        </div>
        <p className={`mt-4 ${typography.small} text-muted`}>{COMPLIANCE_CHECK.hint}</p>
      </PageHero>

      <section className="section-y">
        <div className="page-container">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
            <div className="lg:col-span-7">
              <SectionHeading
                align="left"
                eyebrow="Send a message"
                title={
                  <>
                    Tell us <em>what you need.</em>
                  </>
                }
                lead="Fill in the form and we’ll get back to you as soon as we can."
                className="mb-10"
              />
              <ContactForm />
            </div>

            <aside className="lg:col-span-5" aria-label="Our office">
              <OfficeInfo />
            </aside>
          </div>
        </div>
      </section>

      <iframe
        title={`Map to the ${appConfig.name} office`}
        src={appConfig.contact.mapEmbedUrl}
        className="block h-[320px] w-full border-0 lg:h-[420px]"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </>
  )
}
