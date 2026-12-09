import { useEffect, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { appConfig } from '@/config/app.config'
import { MAIN_NAV, SERVICES_NAV } from '@/constants/navigation.constants'
import { ROUTES } from '@/constants/routes/route.constants'
import { ChevronDownIcon, CloseIcon, MenuIcon } from '@/icons'
import { cn } from '@/utils/string/cn'
import { mobileNavStyles as s } from './Header.styles'

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [openCategory, setOpenCategory] = useState<string | null>(null)

  const close = () => setIsOpen(false)

  // Escape closes the drawer; the page behind it doesn't scroll while it's open
  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (event: KeyboardEvent) => event.key === 'Escape' && setIsOpen(false)
    document.addEventListener('keydown', onKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen])

  return (
    <>
      <button
        type="button"
        className={s.toggle}
        aria-label="Open menu"
        aria-expanded={isOpen}
        aria-controls="mobile-nav"
        onClick={() => setIsOpen(true)}
      >
        <MenuIcon className={s.toggleIcon} />
      </button>

      <div
        className={cn(s.backdrop, isOpen ? 'opacity-100' : 'pointer-events-none opacity-0')}
        onClick={close}
        aria-hidden
      />

      <nav
        id="mobile-nav"
        aria-label="Main"
        className={cn(s.drawer, isOpen ? 'translate-x-0' : 'invisible -translate-x-full')}
      >
        <div className={s.drawerHeader}>
          <Link to={ROUTES.home} className={s.drawerTitle} onClick={close}>
            {appConfig.fullName}
          </Link>
          <button type="button" className={s.close} aria-label="Close menu" onClick={close}>
            <CloseIcon className={s.closeIcon} />
          </button>
        </div>

        <ul className={s.body}>
          {MAIN_NAV.map((item) =>
            item.to === ROUTES.services.root ? (
              <li key={item.label} className={s.line}>
                <button
                  type="button"
                  className={s.expandButton}
                  aria-expanded={servicesOpen}
                  onClick={() => setServicesOpen((open) => !open)}
                >
                  {item.label}
                  <ChevronDownIcon
                    className={cn('size-5 transition-transform', servicesOpen && 'rotate-180')}
                  />
                </button>

                {servicesOpen && (
                  <ul className={s.subList}>
                    <li>
                      <Link to={ROUTES.services.root} className={s.subLink} onClick={close}>
                        All services
                      </Link>
                    </li>
                    {SERVICES_NAV.map((category) => {
                      const expanded = openCategory === category.label
                      return (
                        <li key={category.label}>
                          <div className="flex items-center gap-1">
                            {category.to ? (
                              <Link to={category.to} className={s.subLink} onClick={close}>
                                {category.label}
                              </Link>
                            ) : (
                              <span className={s.disabled}>{category.label}</span>
                            )}
                            {category.children && (
                              <button
                                type="button"
                                className="text-muted hover:text-black"
                                aria-label={`${expanded ? 'Hide' : 'Show'} ${category.label} services`}
                                aria-expanded={expanded}
                                onClick={() => setOpenCategory(expanded ? null : category.label)}
                              >
                                <ChevronDownIcon
                                  className={cn('size-5 transition-transform', expanded && 'rotate-180')}
                                />
                              </button>
                            )}
                          </div>

                          {category.children && expanded && (
                            <ul className={s.subSubList}>
                              {category.children.map((child) => (
                                <li key={child.label}>
                                  {child.to ? (
                                    <Link to={child.to} className={s.subSubLink} onClick={close}>
                                      {child.label}
                                    </Link>
                                  ) : (
                                    <span className={s.disabled}>{child.label}</span>
                                  )}
                                </li>
                              ))}
                            </ul>
                          )}
                        </li>
                      )
                    })}
                  </ul>
                )}
              </li>
            ) : (
              <li key={item.label} className={s.line}>
                <Link
                  to={item.to}
                  className={s.link}
                  activeOptions={{ exact: item.to === ROUTES.home }}
                  activeProps={{ className: s.linkActive }}
                  inactiveProps={{ className: s.linkInactive }}
                  onClick={close}
                >
                  {item.label}
                </Link>
              </li>
            ),
          )}
        </ul>
      </nav>
    </>
  )
}
