import { createFileRoute } from '@tanstack/react-router'
import { pageTitle } from '@/config/app.config'
import { SECTOR_IDS, type SectorId } from '@/constants/content/clientSectors.constants'
import { OurClientsPage } from '@/pages/clients/OurClientsPage'

interface ClientsSearch {
  sector?: SectorId
}

export const Route = createFileRoute('/ourclients')({
  head: () => ({ meta: [{ title: pageTitle('Our Clients') }] }),
  validateSearch: (search: Record<string, unknown>): ClientsSearch => ({
    sector: SECTOR_IDS.includes(search.sector as SectorId) ? (search.sector as SectorId) : undefined,
  }),
  component: OurClientsPage,
})
