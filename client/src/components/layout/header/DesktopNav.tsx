import { useEffect, useRef, useState, type FocusEvent, type KeyboardEvent } from 'react'
import { Link, useRouterState } from '@tanstack/react-router'
import { typography } from '@/components/common/typography'
import { MAIN_NAV, SERVICES_NAV } from '@/constants/navigation.constants'
import { ROUTES } from '@/constants/routes/route.constants'
import { ArrowRightIcon, ChevronDownIcon } from '@/icons'
import { cn } from '@/utils/string/cn'
import { desktopNavStyles as s } from './Header.styles'

/** "Talk to us" in the header already leads to the contact page */
const LINKS = MAIN_NAV.filter((item) => item.to !== ROUTES.contact)

/** Short pause before the mega menu closes, so moving the mouse from the button to the panel doesn't close it */
const CLOSE_DELAY_MS = 200

export function DesktopNav() {
  return (
    <nav className={s.nav} aria-label="Main">
      <ul className={s.list}>
        {LINKS.map((item) => (
          <li key={item.label}>
            {item.to === ROUTES.services.root ? (
              <ServicesMenu />
            ) : (
              <Link to={item.to} className={s.link} activeOptions={{ exact: item.to === ROUTES.home }}>
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  )
}

function ServicesMenu() {
  const [open, setOpen] = useState(false)
  const closeTimer = useRef<number | undefined>(undefined)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const isServicesPage = useRouterState({
    select: (state) => state.location.pathname.startsWith(ROUTES.services.root),
  })

  useEffect(() => () => window.clearTimeout(closeTimer.current), [])

  const show = () => {
    window.clearTimeout(closeTimer.current)
    setOpen(true)
  }
  const hideSoon = () => {
    closeTimer.current = window.setTimeout(() => setOpen(false), CLOSE_DELAY_MS)
  }
  const close = () => {
    window.clearTimeout(closeTimer.current)
    setOpen(false)
  }

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && open) {
      close()
      buttonRef.current?.focus()
    }
  }
  // Keyboard users: close once focus leaves the menu
  const onBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) close()
  }

  return (
    <div onMouseEnter={show} onMouseLeave={hideSoon} onKeyDown={onKeyDown} onBlur={onBlur}>
      <button
        ref={buttonRef}
        type="button"
        className={s.link}
        data-active={isServicesPage || undefined}
        aria-expanded={open}
        aria-controls="services-menu"
        onClick={() => (open ? close() : show())}
      >
        Services
        <ChevronDownIcon className={cn(s.chevron, open && s.chevronOpen)} aria-hidden />
      </button>

      <div id="services-menu" className={cn(s.panel, open ? s.panelOpen : s.panelClosed)}>
        <div className={s.panelInner}>
          <div className={s.intro}>
            <p className={`${typography.eyebrow} text-brand-teal`}>Our services</p>
            <p className={s.introTitle}>Everything your business needs, from compliance to growth.</p>
            <Link to={ROUTES.services.root} className={s.allLink} onClick={close}>
              View all services
              <ArrowRightIcon className={s.allArrow} aria-hidden />
            </Link>
          </div>

          <ul className={s.groups}>
            {SERVICES_NAV.map((category) => (
              <li key={category.label}>
                {category.to ? (
                  <Link
                    to={category.to}
                    className={s.categoryLink}
                    activeOptions={{ exact: true }}
                    onClick={close}
                  >
                    {category.label}
                  </Link>
                ) : (
                  <span className={s.categoryText}>
                    {category.label}
                    <span className={s.soon}>Coming soon</span>
                  </span>
                )}
                {category.description && <p className={s.categoryDescription}>{category.description}</p>}

                {category.children && (
                  <ul className={s.childList}>
                    {category.children.map((child) => (
                      <li key={child.label}>
                        {child.to ? (
                          <Link to={child.to} className={s.childLink} onClick={close}>
                            {child.label}
                          </Link>
                        ) : (
                          <span className={s.childDisabled}>{child.label}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
