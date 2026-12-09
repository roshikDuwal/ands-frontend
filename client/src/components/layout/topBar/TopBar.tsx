import { appConfig } from '@/config/app.config'
import { FacebookIcon, InstagramIcon, MailIcon, PhoneIcon } from '@/icons'
import { topBarStyles as s } from './TopBar.styles'

const { contact, social } = appConfig

export function TopBar() {
  return (
    <div className={s.wrapper}>
      <ul className={s.bar}>
        <li>
          <a className={s.item} href={`tel:${contact.primaryPhone}`}>
            <PhoneIcon className={s.itemIcon} aria-hidden />
            {contact.primaryPhone}
          </a>
        </li>
        <li>
          <a className={s.item} href={`mailto:${contact.email}`}>
            <MailIcon className={s.itemIcon} aria-hidden />
            {contact.email}
          </a>
        </li>
        <li className={s.socials}>
          <a
            className={s.socialLink}
            style={{ animationDelay: '0.3s' }}
            href={social.facebook}
            target="_blank"
            rel="noreferrer"
            aria-label="ANDS on Facebook"
          >
            <FacebookIcon className={s.socialIcon} />
          </a>
          <a
            className={s.socialLink}
            style={{ animationDelay: '0.5s' }}
            href={social.instagram}
            target="_blank"
            rel="noreferrer"
            aria-label="ANDS on Instagram"
          >
            <InstagramIcon className={s.socialIcon} />
          </a>
        </li>
      </ul>
    </div>
  )
}
