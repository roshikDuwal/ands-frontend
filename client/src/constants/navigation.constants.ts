import type { IconType } from 'react-icons'
import { AuditIcon, CalculatorIcon, GrowthIcon, InsightsIcon, TaxIcon } from '@/icons'
import { ROUTES } from './routes/route.constants'

export interface NavLinkItem {
  label: string
  /** Omitted for services that are listed but not offered online yet (rendered as "coming soon"). */
  to?: string
  /** One line shown under a service category in the menus */
  description?: string
  /** A few sentences for the services overview page */
  overview?: string
  icon?: IconType
  children?: NavLinkItem[]
}

export const MAIN_NAV: NavLinkItem[] = [
  { label: 'Home', to: ROUTES.home },
  { label: 'About', to: ROUTES.about },
  { label: 'Services', to: ROUTES.services.root },
  { label: 'Clients', to: ROUTES.clients },
  { label: 'Contact', to: ROUTES.contact },
]

export const SERVICES_NAV: NavLinkItem[] = [
  {
    label: 'Tax & Compliance',
    to: ROUTES.services.taxAndCompliance.root,
    description: 'Books, tax filings and registrations, kept on time.',
    icon: TaxIcon,
    overview:
      'Your bookkeeping, VAT, TDS, SSF and OCR filings handled every month by one team, plus help registering a new company or fixing filings that are already late.',
    children: [
      { label: 'Monthly Accounting & Compliance', to: ROUTES.services.taxAndCompliance.monthlyAccounting },
      { label: 'VAT, TDS & Income Tax', to: ROUTES.services.taxAndCompliance.vatAndTax },
      { label: 'Company Registration', to: ROUTES.services.taxAndCompliance.companyRegistration },
      { label: 'Late Filings & Penalty Waivers', to: ROUTES.services.taxAndCompliance.lateFilings },
    ],
  },
  {
    label: 'Audit & Assurance',
    to: ROUTES.services.auditAndAssurance.root,
    description: 'Independent checks that protect your business.',
    icon: AuditIcon,
    overview:
      'We maintain excellent relationships with our clients by taking the time to truly understand their business and provide a quality led, risk-focused service.',
    children: [
      { label: 'Internal Audit', to: ROUTES.services.auditAndAssurance.internalAudit },
      { label: 'NAS Reporting', to: ROUTES.services.auditAndAssurance.nasReporting },
    ],
  },
  {
    label: 'Business Services',
    to: ROUTES.services.businessServices.root,
    description: 'The day-to-day running of your books and people.',
    icon: CalculatorIcon,
    overview:
      'A spectrum of services to help you with the routines and responsibilities of running your company, managing the business and its money, so you have time to do what you do best.',
    children: [
      { label: 'Management Accounting', to: ROUTES.services.businessServices.managementAccounting },
      { label: 'Payroll Services', to: ROUTES.services.businessServices.payroll },
    ],
  },
  {
    label: 'Corporate Finance',
    to: ROUTES.services.corporateFinance.root,
    description: 'Advice for deals, investment and growth.',
    icon: GrowthIcon,
    overview:
      'From fast-growing start-ups to established family businesses and public entities, we help to plan and negotiate the changes associated with growth.',
    children: [
      { label: 'Due Diligence', to: ROUTES.services.corporateFinance.dueDiligence },
      {
        label: 'Project Finance and Financial Modeling',
        to: ROUTES.services.corporateFinance.projectFinance,
      },
    ],
  },
  {
    label: 'Management Consultancy',
    to: ROUTES.services.managementConsultancy,
    description: 'An outside view to improve how you operate.',
    icon: InsightsIcon,
    overview:
      'Helping organisations improve their performance by analysing existing problems and developing practical plans for improvement, with an objective outside view.',
  },
  {
    label: 'Dispute Services',
    description: 'Support when things go wrong.',
    overview:
      'Support with liquidation, closure and investigations when a business faces difficult decisions.',
    children: [{ label: 'Liquidation/Closure' }, { label: 'Investigation' }],
  },
]

export const FOOTER_COMPANY_NAV: NavLinkItem[] = [
  { label: 'About us', to: ROUTES.about },
  { label: 'Our clients', to: ROUTES.clients },
  { label: 'All services', to: ROUTES.services.root },
  { label: 'Contact', to: ROUTES.contact },
]

export interface ExternalLink {
  label: string
  href: string
}

/** Government and regulator sites clients use most */
export const FOOTER_OFFICIAL_LINKS: ExternalLink[] = [
  { label: 'IRD', href: 'https://ird.gov.np/' },
  { label: 'OCR', href: 'https://ocr.gov.np/' },
  { label: 'NRB', href: 'https://www.nrb.org.np/' },
  { label: 'Nepal Stock', href: 'https://nepalstock.com/' },
]

/** Everyday tools for payments, shares and paperwork */
export const FOOTER_TOOL_LINKS: ExternalLink[] = [
  { label: 'Connect IPS', href: 'https://connectips.com/' },
  { label: 'Mero Share', href: 'https://meroshare.cdsc.com.np/#/login' },
  { label: 'Date Converter', href: 'https://www.hamropatro.com/date-converter' },
  { label: 'Image to PDF', href: 'https://www.ilovepdf.com/jpg_to_pdf' },
  { label: 'Online Khabar', href: 'https://www.onlinekhabar.com/' },
]
