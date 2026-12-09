import { Link } from '@tanstack/react-router'
import { appConfig } from '@/config/app.config'
import {
  FOOTER_NAV,
  FOOTER_QUICK_LINKS,
  FOOTER_USEFUL_LINKS,
  type ExternalLink,
} from '@/constants/navigation.constants'
import { footerStyles as s } from './Footer.styles'

export function Footer() {
  return (
    <footer className={s.footer}>
      <div className={s.divider} />

      <div className={s.columns}>
        <section className={s.column}>
          <h2 className={s.heading}>Company Address</h2>
          <h3 className={s.subheading}>Address:</h3>
          <p className={s.detailList}>{appConfig.contact.address}</p>
          <h3 className={s.subheading}>Phone:</h3>
          <ul className={s.detailList}>
            {appConfig.contact.phones.map((phone) => (
              <li key={phone}>{phone}</li>
            ))}
          </ul>
        </section>

        <section className={s.column}>
          <h2 className={s.heading}>Our Services</h2>
          <ul className={s.linkGrid}>
            {FOOTER_NAV.map((item) => (
              <li key={item.label} className={s.linkItem}>
                <Link to={item.to} className={s.link}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <ExternalLinkColumn title="Quick Links:" links={FOOTER_QUICK_LINKS} />
        <ExternalLinkColumn title="Useful Links & Info:" links={FOOTER_USEFUL_LINKS} />
      </div>

      <p className={s.copyright}>
        Copyright © {appConfig.copyrightYear} | Powered by {appConfig.name} | All Rights Reserved
      </p>
    </footer>
  )
}

function ExternalLinkColumn({ title, links }: { title: string; links: ExternalLink[] }) {
  return (
    <section className={s.column}>
      <h2 className={s.heading}>{title}</h2>
      <ul className={s.linkGrid}>
        {links.map((link) => (
          <li key={link.label} className={s.linkItem}>
            <a href={link.href} target="_blank" rel="noreferrer" className={s.link}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
