import { createFileRoute } from '@tanstack/react-router'
import { pageTitle } from '@/config/app.config'
import { SECTOR_IDS, type SectorId } from '@/constants/content/clientSectors.constants'
import { OurClientsPage } from '@/pages/clients/OurClientsPage'

interface ClientsSearch {
  /** Show only one industry, e.g. /ourclients?sector=fmcg */
  sector?: SectorId
}

export const Route = createFileRoute('/ourclients')({
  head: () => ({ meta: [{ title: pageTitle('Our Clients') }] }),
  // Unknown values are ignored, so an old or mistyped link still shows every client
  // Set explicitly to undefined: the router keeps raw values that validation leaves out
  validateSearch: (search: Record<string, unknown>): ClientsSearch => ({
    sector: SECTOR_IDS.includes(search.sector as SectorId) ? (search.sector as SectorId) : undefined,
  }),
  component: OurClientsPage,
})
