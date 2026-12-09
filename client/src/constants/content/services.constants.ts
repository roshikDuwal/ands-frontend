import type { ServiceSummary } from '@/model/services/service.model'
import { ROUTES } from '@/constants/routes/route.constants'

const { services } = ROUTES

export const SERVICE_CATEGORIES: ServiceSummary[] = [
  {
    title: 'Audit And Assurance',
    description:
      'We maintain excellent relationships with our clients by taking the time to truly understand their business and provide a quality led, risk-focused service.',
    to: services.auditAndAssurance.root,
  },
  {
    title: 'Business Services',
    description:
      "There are very few advisers who can provide the full spectrum of corporate finance advice to middle market businesses both public and private – ANDS's corporate finance team can.",
    to: services.businessServices.root,
  },
  {
    title: 'Corporate Finance',
    description:
      'From fast-growing start-ups to established family businesses and public entities, we help to plan and negotiate the changes associated with growth.',
    to: services.corporateFinance.root,
  },
  {
    title: 'Dispute Services',
    description:
      'Maintaining lean, efficient business processes is a critical part of keeping in front of the competition. We can help you to face these challenges, ensuring you are amongst those that continue to prosper into the future.',
  },
  {
    title: 'Management Consultancy',
    description:
      'At ANDS. we provide a spectrum of services to help you on the routines and responsibilities of running your company, managing the business and its money.',
    to: services.managementConsultancy,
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
