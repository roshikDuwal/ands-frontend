import { ROUTES } from './routes/route.constants'

export interface NavLinkItem {
  label: string
  /** Omitted for services that are listed but not offered online yet (rendered disabled). */
  to?: string
  children?: NavLinkItem[]
}

export const MAIN_NAV: NavLinkItem[] = [
  { label: 'Home', to: ROUTES.home },
  { label: 'About us', to: ROUTES.about },
  { label: 'Services', to: ROUTES.services.root },
  { label: 'Our Client', to: ROUTES.clients },
  { label: 'Contact us', to: ROUTES.contact },
]

export const SERVICES_NAV: NavLinkItem[] = [
  {
    label: 'Audit and Assurance',
    to: ROUTES.services.auditAndAssurance.root,
    children: [
      { label: 'Internal Audit', to: ROUTES.services.auditAndAssurance.internalAudit },
      { label: 'NAS Reporting', to: ROUTES.services.auditAndAssurance.nasReporting },
    ],
  },
  {
    label: 'Business Services',
    to: ROUTES.services.businessServices.root,
    children: [
      { label: 'Management Accounting', to: ROUTES.services.businessServices.managementAccounting },
      { label: 'Payroll Services', to: ROUTES.services.businessServices.payroll },
    ],
  },
  {
    label: 'Corporate Finance',
    to: ROUTES.services.corporateFinance.root,
    children: [
      { label: 'Due Diligence', to: ROUTES.services.corporateFinance.dueDiligence },
      {
        label: 'Project Finance and Financial Modeling',
        to: ROUTES.services.corporateFinance.projectFinance,
      },
    ],
  },
  { label: 'Management Consultancy', to: ROUTES.services.managementConsultancy },
  {
    label: 'Dispute Services',
    children: [{ label: 'Liquidation/Closure' }, { label: 'Investigation' }],
  },
]

export const FOOTER_NAV: NavLinkItem[] = [
  { label: 'Home', to: ROUTES.home },
  { label: 'About Us', to: ROUTES.about },
  { label: 'Services', to: ROUTES.services.root },
  { label: 'Contact Us', to: ROUTES.contact },
]

export interface ExternalLink {
  label: string
  href: string
}

export const FOOTER_QUICK_LINKS: ExternalLink[] = [
  { label: 'IRD', href: 'https://ird.gov.np/' },
  { label: 'OCR', href: 'https://ocr.gov.np/' },
  { label: 'NRB', href: 'https://www.nrb.org.np/' },
  { label: 'Online Khabar', href: 'https://www.onlinekhabar.com/' },
  { label: 'Nepal Stock', href: 'https://nepalstock.com/' },
]

export const FOOTER_USEFUL_LINKS: ExternalLink[] = [
  { label: 'Connect IPS', href: 'https://connectips.com/' },
  { label: 'Image Converter', href: 'https://www.ilovepdf.com/jpg_to_pdf' },
  { label: 'Mero Share', href: 'https://meroshare.cdsc.com.np/#/login' },
  { label: 'Date Converter', href: 'https://www.hamropatro.com/date-converter' },
]
