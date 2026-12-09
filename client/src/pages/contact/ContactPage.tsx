import { SectionHeading } from '@/components/common/typography'
import { ContactForm } from '@/components/feature/contact/contactForm'
import { OfficeInfo } from '@/components/feature/contact/officeInfo'
import { PageHero } from '@/components/shared/pageHero'
import { appConfig } from '@/config/app.config'
import { ROUTES } from '@/constants/routes/route.constants'


export function ContactPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Home', to: ROUTES.home }, { label: 'Contact' }]}
        eyebrow="Contact us"
        title="Let’s talk about your business"
        lead="Call, message or visit us, or send a note below. Tell us what you need and the right person will get back to you."
      />

      <section className='pb-20' >
        <div className="page-container">
          <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <SectionHeading
                align="left"
                eyebrow="Send a message"
                title="Tell us what you need"
                lead="Fill in the form and we’ll get back to you as soon as we can."
                className="mb-8"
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
