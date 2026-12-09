import type { IconType } from 'react-icons'
import { BusinessIcon, EventIcon, SavingsIcon, ServicesIcon } from '@/icons'

export const SECTOR_IDS = ['fmcg', 'finance', 'real-estate', 'tech-ev'] as const
export type SectorId = (typeof SECTOR_IDS)[number]

export interface ClientSector {
  /** Used in links, e.g. /ourclients?sector=fmcg */
  id: SectorId
  title: string
  /** For filters and tags */
  shortTitle: string
  /** One line for the home page */
  summary: string
  description: string
  icon: IconType
}

/** Shown on the home page and the Clients page. */
export const CLIENT_SECTORS: ClientSector[] = [
  {
    id: 'fmcg',
    title: 'FMCG',
    shortTitle: 'FMCG',
    summary:
      'Beverage, liquor and consumer goods suppliers, including suppliers to major Nepali manufacturers.',
    icon: SavingsIcon,
    description:
      'Fast-moving consumer goods are products that sell quickly at relatively low cost. These goods are also called consumer packaged goods. The Nepal FMCG sector is the largest manufacturing sector in the country accounting for 14% of all manufacturing. Our clients include the supply of beverage, liquors (Domestic & International), toiletries items and include the supply of products of large industries in Nepal such as Dabur Nepal Pvt. Ltd., JGI Pvt. Ltd., Unilever Nepal, etc.',
  },
  {
    id: 'finance',
    title: 'Banks, Financial Institutions and Investment',
    shortTitle: 'Finance',
    summary: 'Cooperative societies and financial institutions across the Kathmandu valley.',
    icon: BusinessIcon,
    description:
      'As financial services companies seek opportunities for growth, innovation and revenue, they must face risk, comply with regulations and vie for new customers in an evolving marketplace. Our clients include various cooperative societies in the Kathmandu valley.',
  },
  {
    id: 'real-estate',
    title: 'Real Estate and Construction',
    shortTitle: 'Real estate',
    summary: 'Developers and builders managing growth, regulation and changing demand.',
    icon: ServicesIcon,
    description:
      'The real estate and construction sector is increasingly influenced by rapid technological advancements and significant demographic shifts, including growing urbanization, longevity of baby boomers, and differentiated lifestyle patterns of millennials. In addition, macroeconomic and regulatory developments continue to affect profitability. Executives have their hands full as they look to find ways to respond to these changes, gain a competitive advantage, and drive top- and bottom-line growth.',
  },
  {
    id: 'tech-ev',
    title: 'Tech and EV',
    shortTitle: 'Tech & EV',
    summary: 'Companies building Nepal’s EV charging network and other technology ventures.',
    icon: EventIcon,
    description:
      'There is a need for conveniently accessible charging points for the charging infrastructure to support the Nepalese electric vehicle market. As per reports, there are one million public charging points in the world and not only 0.1% are in Nepal. and this could be a great Business Opportunity to work in EVs Sector. Our clients include the company which supply and establish various charging stations overall the nation.',
  },
]
