import type { ServiceSummary } from '@/model/services/service.model'
import { ROUTES } from '@/constants/routes/route.constants'

const { services } = ROUTES

/**
 * The monthly accounting and compliance plan: the firm's main recurring service.
 * The other Tax & Compliance pages lead here once the one-off work is done.
 */
export const MONTHLY_PLAN = {
  title: 'Monthly Accounting & Compliance',
  /** DRAFT: lowest monthly fee in the client's current agreements (NPR 7,500–115,000 + VAT); confirm before launch */
  feeFrom: 'NPR 7,500 + VAT a month',
  feeNote: 'The fee depends on your number of transactions and staff, and is fixed in a written agreement.',
  /** Short list for the promo box on other pages */
  highlights: [
    'Bookkeeping kept up to date every month',
    'VAT, TDS and SSF filed on time',
    'Payroll, annual tax return and OCR filings',
    'Every deadline tracked for you',
  ],
  to: services.taxAndCompliance.monthlyAccounting,
} as const

export const TAX_AND_COMPLIANCE_SERVICES: ServiceSummary[] = [
  {
    title: MONTHLY_PLAN.title,
    description:
      'Your books, VAT, TDS, SSF, payroll and annual filings handled every month for one agreed fee, with every deadline tracked for you.',
    to: services.taxAndCompliance.monthlyAccounting,
  },
  {
    title: 'VAT, TDS and income tax',
    description:
      'VAT and PAN registration, VAT returns, TDS deposits and returns, annual income tax returns and tax clearance.',
    to: services.taxAndCompliance.vatAndTax,
  },
  {
    title: 'Company registration',
    description:
      'Register your company with OCR, get your PAN and VAT from IRD, and start with your books and filings set up correctly.',
    to: services.taxAndCompliance.companyRegistration,
  },
  {
    title: 'Late filings and penalty waivers',
    description:
      'Behind on returns or OCR filings? We bring everything up to date and apply for fine relief where a waiver applies, confidentially.',
    to: services.taxAndCompliance.lateFilings,
  },
]

export const AUDIT_AND_ASSURANCE_SERVICES: ServiceSummary[] = [
  {
    title: 'NAS reporting',
    description:
      'The complexities of converting to NAS pose a considerable drain on time and resources for any financial department, requiring potentially hundreds of hours of work to deal effectively with all matters arising. We’re here to help free your time.',
    to: services.auditAndAssurance.nasReporting,
  },
  {
    title: 'Internal audit',
    description:
      'Our expert auditors take a risk-based approach, identifying the areas that are of most risk to an organization’s operational effectiveness.',
    to: services.auditAndAssurance.internalAudit,
  },
]

export const BUSINESS_SERVICES: ServiceSummary[] = [
  {
    title: 'Management accounting',
    description:
      'Advisers from ANDS. can put a set of figures into perspective. We’ll be able to discuss them with you to determine what the management accounts actually say about the state of your business.',
    to: services.businessServices.managementAccounting,
  },
  {
    title: 'Payroll',
    description:
      'ANDS. can offer a fully comprehensive payroll service unique to each client’s individual needs.',
    to: services.businessServices.payroll,
  },
]

export const CORPORATE_FINANCE_SERVICES: ServiceSummary[] = [
  {
    title: 'Project finance and financial modeling',
    description:
      'ANDS. has developed an excellent team and first-rate service line in project finance which works closely with the firm’s financial modeling offering and associated advisory team.',
    to: services.corporateFinance.projectFinance,
  },
  {
    title: 'Due diligence',
    description:
      'Without a doubt, the success of acquisition to an acquirer can be significantly influenced by the extent and quality of due diligence undertaken. Financial due diligence is a key aspect of the overall investigation into the target.',
    to: services.corporateFinance.dueDiligence,
  },
]

export const MANAGEMENT_CONSULTANCY_SERVICES: ServiceSummary[] = [
  {
    title: 'Outsourcing',
    description:
      'The back office may be business critical, but it’s hardly inspirational. It distracts your focus from what you should be doing; increasing growth and maximising profits. ANDS, challenges the way back office services have traditionally been supplied allowing you to concentrate on growing your business.',
  },
  {
    title: 'Taxation',
    description:
      'There will frequently be several facets to every tax decision. To see how the questions around tax all fit together, ask ANDS.We have experience, knowledge, and understanding of taxation and appreciate the needs of both business and personal clients.',
  },
]
