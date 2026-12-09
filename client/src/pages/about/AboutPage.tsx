import introPoster from '@/assets/images/intro-poster.webp'
import introVideo from '@/assets/videos/intro.mp4'
import { VideoBanner } from '@/components/shared/videoBanner'
import { appConfig } from '@/config/app.config'
import { MailIcon, PhoneIcon } from '@/icons'

const body = 'mb-4 font-roboto text-[15px] leading-[26px] font-medium'

export function AboutPage() {
  return (
    <>
      <div className="px-[5%]">
        <VideoBanner src={introVideo} poster={introPoster} loading="eager" heightClassName="h-[60vh]" />
      </div>

      <section className="flex w-full flex-col items-center py-[30px] text-center tracking-[1px]">
        <div className="w-[90%] border-l-4 border-[#ececec] pl-2.5 md:w-[70%]">
          <p className="mb-2 text-center font-black text-brand-purple italic">
            “Do the business with no stress, we will take care of your finances and compliances.”
          </p>
          <p className={`${body} text-justify`}>
            With the belief that the key to providing the professional accounting and consulting services is
            to match them with the client’s specific needs, the firm has been working closely with its clients
            and has been providing accounting, auditing, taxation, and consulting services.
          </p>
        </div>

        <div className="mt-10 w-[90%] text-justify md:w-[70%]">
          <h1 className="mb-2 font-raleway text-2xl leading-7 font-bold">
            About {appConfig.name} ({appConfig.fullName})
          </h1>
          <p className={body}>
            Professionalism in service is what the firm strives for. We are a group of persons who are capable
            of dealing with the actual need of the clients.
          </p>
          <p className={body}>
            The combination of the firm’s expertise, high standards of services, experience of specialized
            team members and the energy of individual staff reflects upon the firm’s outstanding
            performance.The firm emphasizes on the fact that it is extremely important to continually educate
            themselves in order to improve their knowledge and technical expertise.
          </p>
          <p className={body}>
            The firm is devoted to integrity in their efforts, in their commitments to clients and their
            people and in their conduct.
          </p>
        </div>

        <ul className="flex w-[90%] flex-wrap items-center justify-start md:w-4/5">
          <li className="mx-5 my-1.5 hidden items-center gap-1 sm:flex">
            <PhoneIcon className="size-6 shrink-0" aria-hidden />
            <span className="font-roboto text-sm leading-[26px]">{appConfig.contact.phones.join(' , ')}</span>
          </li>
          <li className="mx-5 my-1.5 flex items-center gap-1">
            <MailIcon className="size-6 shrink-0" aria-hidden />
            <a href={`mailto:${appConfig.contact.email}`} className="font-roboto text-sm leading-[26px]">
              {appConfig.contact.email}
            </a>
          </li>
        </ul>
      </section>
    </>
  )
}
