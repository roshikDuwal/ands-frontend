import { Link } from '@tanstack/react-router'
import { MAIN_NAV, SERVICES_NAV, type NavLinkItem } from '@/constants/navigation.constants'
import { ROUTES } from '@/constants/routes/route.constants'
import { ChevronDownIcon, ChevronRightIcon } from '@/icons'
import { desktopNavStyles as s } from './Header.styles'

export function DesktopNav() {
  return (
    <nav className={s.nav} aria-label="Main">
      {MAIN_NAV.map((item) =>
        item.to === ROUTES.services.root ? (
          <ServicesMenu key={item.label} item={item} />
        ) : (
          <div key={item.label} className={s.topItem}>
            <Link
              to={item.to}
              className={s.topLink}
              activeOptions={{ exact: item.to === ROUTES.home }}
              activeProps={{ className: s.topActive }}
              inactiveProps={{ className: s.topInactive }}
            >
              {item.label}
            </Link>
          </div>
        ),
      )}
    </nav>
  )
}

function ServicesMenu({ item }: { item: NavLinkItem }) {
  return (
    <div className={s.servicesGroup}>
      <Link
        to={item.to}
        className={s.topLink}
        activeProps={{ className: s.topActive }}
        inactiveProps={{ className: s.topInactive }}
      >
        {item.label}
        <ChevronDownIcon className="size-6 pb-1" aria-hidden />
      </Link>

      <ul className={s.dropdown}>
        {SERVICES_NAV.map((category) => (
          <li key={category.label} className={s.dropdownItem}>
            {category.to ? (
              <Link
                to={category.to}
                className={s.dropdownLink}
                activeProps={{ className: s.dropdownActive }}
                inactiveProps={{ className: s.dropdownInactive }}
              >
                {category.label}
                {category.children && <ChevronRightIcon className="size-4" aria-hidden />}
              </Link>
            ) : (
              <span className={s.dropdownDisabled}>
                {category.label}
                {category.children && <ChevronRightIcon className="size-4" aria-hidden />}
              </span>
            )}

            {category.children && (
              <ul className={s.submenu}>
                {category.children.map((child) => (
                  <li key={child.label} className={s.submenuItem}>
                    {child.to ? (
                      <Link to={child.to} className={s.submenuLink} activeProps={{ className: 'text-black' }}>
                        {child.label}
                      </Link>
                    ) : (
                      <span className={s.submenuDisabled}>{child.label}</span>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
