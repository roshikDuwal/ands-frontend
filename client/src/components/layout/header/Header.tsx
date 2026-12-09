import { Link } from '@tanstack/react-router'
import logo from '@/assets/images/logo.webp'
import { buttonStyles } from '@/components/common/button'
import { appConfig } from '@/config/app.config'
import { ROUTES } from '@/constants/routes/route.constants'
import { useHeaderScroll } from '@/hooks/common/useHeaderScroll'
import { PhoneIcon } from '@/icons'
import { cn } from '@/utils/string/cn'
import { DesktopNav } from './DesktopNav'
import { MobileNav } from './MobileNav'
import { UtilityBar } from './UtilityBar'
import { headerStyles as s } from './Header.styles'

export function Header() {
  const { scrolled, hidden } = useHeaderScroll()

  return (
    <>
      <UtilityBar />
      <header className={cn(s.header, scrolled ? s.headerScrolled : s.headerTop, hidden && s.headerHidden)}>
        <div className={cn(s.row, scrolled ? s.rowScrolled : s.rowTop)}>
          <Link to={ROUTES.home} className={s.logoLink} aria-label={`${appConfig.brandName}, home`}>
            <img src={logo} alt="" className={cn(s.logo, scrolled ? s.logoScrolled : s.logoTop)} />
          </Link>

          <DesktopNav />

          <div className={s.actions}>
            <span className={s.cta}>
              <Link to={ROUTES.contact} className={buttonStyles('compact')}>
                Talk to us
              </Link>
            </span>
            {/* On phones calling is the main action, so it is always one tap away */}
            <a href={`tel:${appConfig.contact.primaryPhone}`} className={s.iconButton} aria-label="Call us">
              <PhoneIcon className={s.icon} />
            </a>
            <MobileNav />
          </div>
        </div>
      </header>
    </>
  )
}
