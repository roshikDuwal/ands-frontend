import type { SectorId } from './clientSectors.constants'

export interface Client {
  name: string
  sector: SectorId
  /** Year the engagement started */
  since?: number
  /** Service names exactly as in the services menu, so they can link to their pages */
  services: string[]
  /** Logo file; until it exists, the client's initials are shown */
  logo?: string
}

/**
 * Clients the firm currently works with, shown on the Clients page.
 *
 * MOCK: every entry below is sample data. Replace with real clients, and get each client's
 * permission before publishing their name or logo. Logos go in src/assets/images/clients/.
 */
export const CLIENTS: Client[] = [
  {
    name: 'Sample Beverages Pvt. Ltd.',
    sector: 'fmcg',
    since: 2020,
    services: ['Internal Audit', 'Payroll Services'],
  },
  {
    name: 'Sample Consumer Goods Distributors',
    sector: 'fmcg',
    since: 2022,
    services: ['Management Accounting'],
  },
  {
    name: 'Sample Savings & Credit Cooperative Ltd.',
    sector: 'finance',
    since: 2019,
    services: ['Internal Audit', 'NAS Reporting'],
  },
  {
    name: 'Sample Multipurpose Cooperative Ltd.',
    sector: 'finance',
    since: 2021,
    services: ['Internal Audit'],
  },
  {
    name: 'Sample Builders Pvt. Ltd.',
    sector: 'real-estate',
    since: 2021,
    services: ['Project Finance and Financial Modeling', 'Management Accounting'],
  },
  {
    name: 'Sample Housing Developers',
    sector: 'real-estate',
    since: 2023,
    services: ['Due Diligence'],
  },
  {
    name: 'Sample EV Charging Pvt. Ltd.',
    sector: 'tech-ev',
    since: 2022,
    services: ['Project Finance and Financial Modeling', 'Due Diligence'],
  },
  {
    name: 'Sample Tech Solutions Pvt. Ltd.',
    sector: 'tech-ev',
    since: 2023,
    services: ['Payroll Services', 'Management Accounting'],
  },
]
