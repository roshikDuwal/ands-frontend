import { appConfig } from '@/config/app.config'
import { ClockIcon, FacebookIcon, InstagramIcon, LocationIcon, MailIcon, PhoneIcon } from '@/icons'
import { utilityBarStyles as s } from './Header.styles'

const { contact, social } = appConfig

/** Contact strip above the header on large screens. On phones these live in the menu and footer. */
export function UtilityBar() {
  return (
    <div className={s.bar}>
      <div className={s.inner}>
        <div className={s.group}>
          <span className={s.item}>
            <ClockIcon className={s.icon} aria-hidden />
            {contact.officeHours}
          </span>
          <a className={s.link} href={contact.directionsUrl} target="_blank" rel="noreferrer">
            <LocationIcon className={s.icon} aria-hidden />
            {contact.address}
          </a>
        </div>

        <div className={s.group}>
          <a className={s.link} href={`tel:${contact.primaryPhone}`}>
            <PhoneIcon className={s.icon} aria-hidden />
            {contact.primaryPhone}
          </a>
          <a className={s.link} href={`mailto:${contact.email}`}>
            <MailIcon className={s.icon} aria-hidden />
            {contact.email}
          </a>
          <span className="flex items-center gap-1">
            <a
              className={s.social}
              href={social.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="ANDS on Facebook"
            >
              <FacebookIcon className={s.icon} />
            </a>
            <a
              className={s.social}
              href={social.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="ANDS on Instagram"
            >
              <InstagramIcon className={s.icon} />
            </a>
          </span>
        </div>
      </div>
    </div>
  )
}
