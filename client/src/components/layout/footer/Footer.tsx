import type { ReactNode } from 'react'
import { Link } from '@tanstack/react-router'
import { appConfig } from '@/config/app.config'
import { COMPLIANCE_CHECK } from '@/constants/content/cta.constants'
import {
  FOOTER_COMPANY_NAV,
  // Resources column is hidden for now (see the comment in Footer below)
  // FOOTER_OFFICIAL_LINKS,
  // FOOTER_TOOL_LINKS,
  SERVICES_NAV,
  // type ExternalLink,
} from '@/constants/navigation.constants'
import { ROUTES } from '@/constants/routes/route.constants'
import {
  ClockIcon,
  // ExternalIcon,
  FacebookIcon,
  InstagramIcon,
  LocationIcon,
  MailIcon,
  PhoneIcon,
  WhatsAppIcon,
} from '@/icons'
import { footerStyles as s } from './Footer.styles'

const { contact, social } = appConfig

/** Service categories that have a page */
const SERVICE_LINKS = SERVICES_NAV.filter((category) => category.to)

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className={s.footer}>
      <div className={s.inner}>
        <section className={s.brand} aria-label="Contact">
          {/* Text version of the logo: the image logo is made for light backgrounds */}
          <Link to={ROUTES.home} className={s.wordmark} aria-label={`${appConfig.brandName}, home`}>
            <span className={s.wordmarkName}>{appConfig.name}</span>
            <span className={s.wordmarkSub}>Consulting Group</span>
          </Link>
          <p className={s.tagline}>{appConfig.tagline}</p>

          <ul className={s.contactList}>
            <ContactItem icon={<PhoneIcon className={s.contactIcon} aria-hidden />}>
              <a className={s.contactLink} href={`tel:${contact.primaryPhone}`}>
                {contact.primaryPhone}
              </a>
            </ContactItem>
            <ContactItem icon={<WhatsAppIcon className={s.contactIcon} aria-hidden />}>
              <a className={s.contactLink} href={COMPLIANCE_CHECK.href} target="_blank" rel="noreferrer">
                {COMPLIANCE_CHECK.shortLabel} on WhatsApp
              </a>
            </ContactItem>
            <ContactItem icon={<MailIcon className={s.contactIcon} aria-hidden />}>
              <a className={s.contactLink} href={`mailto:${contact.email}`}>
                {contact.email}
              </a>
            </ContactItem>
            <ContactItem icon={<LocationIcon className={s.contactIcon} aria-hidden />}>
              <span className={s.contactText}>{contact.address}</span>
              <br />
              <a className={s.contactLink} href={contact.directionsUrl} target="_blank" rel="noreferrer">
                Get directions
              </a>
            </ContactItem>
            <ContactItem icon={<ClockIcon className={s.contactIcon} aria-hidden />}>
              <span className={s.contactText}>{contact.officeHours}</span>
            </ContactItem>
          </ul>
        </section>

        <div className={s.linkColumns}>
          <nav aria-label="Services">
            <h2 className={s.heading}>Services</h2>
            <ul className={s.list}>
              {SERVICE_LINKS.map((category) => (
                <li key={category.label}>
                  <Link to={category.to} className={s.link}>
                    {category.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company">
            <h2 className={s.heading}>Company</h2>
            <ul className={s.list}>
              {FOOTER_COMPANY_NAV.map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className={s.link}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Resources column hidden for now. To bring it back, uncomment this, ExternalLinkGroup and
            its imports, and switch footerStyles.inner, brand and linkColumns back to the 12-column layout.
        <section className={s.resources} aria-label="Resources">
          <h2 className={s.heading}>Resources</h2>
          <ExternalLinkGroup title="Official sites" links={FOOTER_OFFICIAL_LINKS} />
          <ExternalLinkGroup title="Handy tools" links={FOOTER_TOOL_LINKS} />
        </section>
        */}
      </div>

      <div className={s.bottom}>
        <div className={s.bottomInner}>
          <div className={s.legal}>
            <p>
              © {appConfig.copyrightYear}–{year} {appConfig.brandName}. All rights reserved.
            </p>
            <p>{appConfig.registration}</p>
          </div>
          <div className={s.socials}>
            <a
              className={s.social}
              href={social.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="ANDS on Facebook"
            >
              <FacebookIcon className={s.socialIcon} />
            </a>
            <a
              className={s.social}
              href={social.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="ANDS on Instagram"
            >
              <InstagramIcon className={s.socialIcon} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

function ContactItem({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <li className={s.contactItem}>
      {icon}
      <span>{children}</span>
    </li>
  )
}

/* Hidden with the Resources column
function ExternalLinkGroup({ title, links }: { title: string; links: ExternalLink[] }) {
  return (
    <div className={s.group}>
      <h3 className={s.subheading}>{title}</h3>
      <ul className={s.resourceList}>
        {links.map((link) => (
          <li key={link.label}>
            <a href={link.href} target="_blank" rel="noreferrer" className={s.link}>
              {link.label}
              <ExternalIcon className={s.externalIcon} aria-hidden />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
*/
