/**
 * Every URL in the site. Paths keep the original casing so existing links and bookmarks keep working.
 */
export const ROUTES = {
  home: '/',
  about: '/aboutus',
  contact: '/contact',
  clients: '/ourclients',
  services: {
    root: '/services',
    taxAndCompliance: {
      root: '/services/TaxAndCompliance',
      monthlyAccounting: '/services/TaxAndCompliance/MonthlyAccounting',
      vatAndTax: '/services/TaxAndCompliance/VatTdsAndIncomeTax',
      companyRegistration: '/services/TaxAndCompliance/CompanyRegistration',
      lateFilings: '/services/TaxAndCompliance/LateFilingsAndPenaltyWaivers',
    },
    auditAndAssurance: {
      root: '/services/Auditandassurance',
      internalAudit: '/services/Auditandassurance/InternalAudit',
      nasReporting: '/services/Auditandassurance/Nasreporting',
    },
    businessServices: {
      root: '/services/BusinessServices',
      managementAccounting: '/services/BusinessServices/ManagementAccounting',
      payroll: '/services/BusinessServices/Payroll',
    },
    corporateFinance: {
      root: '/services/CorporateFinance',
      dueDiligence: '/services/CorporateFinance/DueDiligence',
      projectFinance: '/services/CorporateFinance/ProjectFinanceAndFinancialModeling',
    },
    managementConsultancy: '/services/ManagementConsultancy',
  },
} as const
