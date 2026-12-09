import { useRouterState } from '@tanstack/react-router'
import { SERVICES_NAV, type NavLinkItem } from '@/constants/navigation.constants'

interface ServiceTrail {
  category?: NavLinkItem
  service?: NavLinkItem
}

export function useServiceTrail(): ServiceTrail {
  const pathname = useRouterState({ select: (state) => state.location.pathname.replace(/(.)\/$/, '$1') })

  for (const category of SERVICES_NAV) {
    if (category.to === pathname) return { category }
    const service = category.children?.find((child) => child.to === pathname)
    if (service) return { category, service }
  }
  return {}
}
