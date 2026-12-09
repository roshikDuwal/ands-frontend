import { Link } from '@tanstack/react-router'
import logo from '@/assets/images/logo.webp'
import { appConfig } from '@/config/app.config'
import { ROUTES } from '@/constants/routes/route.constants'
import { TopBar } from '../topBar'
import { DesktopNav } from './DesktopNav'
import { MobileNav } from './MobileNav'
import { headerStyles as s } from './Header.styles'

export function Header() {
  return (
    <header className={s.header}>
      <TopBar />
      <div className={s.row}>
        <Link to={ROUTES.home} className={s.logoLink} aria-label={`${appConfig.name} home`}>
          <img src={logo} alt={appConfig.name} className={s.logo} />
        </Link>
        <DesktopNav />
        <MobileNav />
      </div>
    </header>
  )
}
