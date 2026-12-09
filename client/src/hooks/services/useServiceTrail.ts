import { useRouterState } from '@tanstack/react-router'
import { SERVICES_NAV, type NavLinkItem } from '@/constants/navigation.constants'

interface ServiceTrail {
  /** The service category the current page belongs to (or is) */
  category?: NavLinkItem
  /** The individual service, when the current page is one */
  service?: NavLinkItem
}

/** Works out where the current page sits in the services menu, from its URL. */
export function useServiceTrail(): ServiceTrail {
  // Prerendered pages can be reached with a trailing slash
  const pathname = useRouterState({ select: (state) => state.location.pathname.replace(/(.)\/$/, '$1') })

  for (const category of SERVICES_NAV) {
    if (category.to === pathname) return { category }
    const service = category.children?.find((child) => child.to === pathname)
    if (service) return { category, service }
  }
  return {}
}
