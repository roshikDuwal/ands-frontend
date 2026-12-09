import { ServiceOverview } from '@/components/feature/services/serviceOverview'
import { CLIENT_SECTORS } from '@/constants/content/clientSectors.constants'

const sectors = CLIENT_SECTORS.map(({ title, description }) => ({ title, description }))

export function OurClientsPage() {
  return <ServiceOverview title="Our Clients" services={sectors} servicesHeading={null} />
}
