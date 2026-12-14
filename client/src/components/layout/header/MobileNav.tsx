import { useRef } from 'react'
import { Link } from '@tanstack/react-router'
import { ComplianceCheckButton } from '@/components/shared/complianceCheckButton'
import { appConfig } from '@/config/app.config'
import { MAIN_NAV } from '@/constants/navigation.constants'
import { ROUTES } from '@/constants/routes/route.constants'
import { ClockIcon, CloseIcon, LocationIcon, MailIcon, MenuIcon, PhoneIcon, WhatsAppIcon } from '@/icons'
import { mobileNavStyles as s } from './Header.styles'

const { contact } = appConfig

/**
 * Full-height menu for phones and tablets. Built on the native <dialog>, which traps focus,
 * closes on Escape and returns focus to the menu button, without extra code.
 * Kept short: the main pages and the quickest ways to get in touch. Individual services are
 * reached from the Services page, which lists them all.
 */
export function MobileNav() {
  const dialogRef = useRef<HTMLDialogElement>(null)

  const open = () => dialogRef.current?.showModal()
  const close = () => dialogRef.current?.close()

  return (
    <>
      <button
        type="button"
        className={s.toggle}
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-controls="mobile-nav"
        onClick={open}
      >
        <MenuIcon className={s.icon} />
      </button>

      <dialog
        id="mobile-nav"
        ref={dialogRef}
        aria-label="Menu"
        className={s.dialog}
        // A click on the dimmed backdrop lands on the dialog element itself
        onClick={(event) => event.target === event.currentTarget && close()}
      >
        <div className={s.panel}>
          <div className={s.top}>
            <p className={s.title}>{appConfig.brandName}</p>
            <button type="button" className={s.close} aria-label="Close menu" onClick={close}>
              <CloseIcon className={s.icon} />
            </button>
          </div>

          <nav aria-label="Main" className={s.body}>
            <ul className={s.mainList}>
              {MAIN_NAV.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className={s.mainLink}
                    activeOptions={{ exact: item.to === ROUTES.home }}
                    onClick={close}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={s.footer}>
            <ComplianceCheckButton className="mb-3 w-full" />
            <div className={s.actions}>
              <a className={s.action} href={`tel:${contact.primaryPhone}`}>
                <PhoneIcon className={s.actionIcon} aria-hidden />
                Call
              </a>
              <a
                className={s.action}
                href={`https://wa.me/${contact.whatsapp}`}
                target="_blank"
                rel="noreferrer"
              >
                <WhatsAppIcon className={s.actionIcon} aria-hidden />
                WhatsApp
              </a>
              <a className={s.action} href={`mailto:${contact.email}`}>
                <MailIcon className={s.actionIcon} aria-hidden />
                Email
              </a>
            </div>
            <div className={s.meta}>
              <p className={s.metaRow}>
                <ClockIcon className={s.metaIcon} aria-hidden />
                {contact.officeHours}
              </p>
              <p className={s.metaRow}>
                <LocationIcon className={s.metaIcon} aria-hidden />
                <span>
                  {contact.address} ·{' '}
                  <a className={s.metaLink} href={contact.directionsUrl} target="_blank" rel="noreferrer">
                    Directions
                  </a>
                </span>
              </p>
            </div>
          </div>
        </div>
      </dialog>
    </>
  )
}
