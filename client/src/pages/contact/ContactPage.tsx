import { ToastContainer } from 'react-toastify'
import { ContactForm } from '@/components/feature/contact/contactForm'
import { OfficeDetails } from '@/components/feature/contact/officeDetails'
import { appConfig } from '@/config/app.config'
import { useScrollAnimations } from '@/hooks/common/useScrollAnimations'

export function ContactPage() {
  useScrollAnimations()

  return (
    <div className="p-4 font-roboto md:p-0">
      <ToastContainer position="top-center" limit={1} />

      <div className="flex w-full flex-col justify-center tracking-[1px] md:flex-row">
        <section className="flex w-full flex-col items-center justify-center bg-panel-warm p-2.5 text-center shadow-[0_-3px_10px_-5px_black] md:w-[55%] md:shadow-[-3px_0_10px_-5px_black]">
          <h1 className="mt-4 mb-2 text-[30px] leading-tight font-black capitalize">
            We love to hear from you
          </h1>
          <ContactForm />
        </section>

        <section className="flex w-full flex-col items-center justify-center pt-12 shadow-[0_3px_10px_-5px_black] md:w-[35%] md:justify-start md:shadow-[5px_0_10px_-5px_black]">
          <OfficeDetails />
        </section>
      </div>

      <iframe
        title={`Map to the ${appConfig.name} office`}
        src={appConfig.contact.mapEmbedUrl}
        className="block h-[350px] w-full border-0"
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  )
}
