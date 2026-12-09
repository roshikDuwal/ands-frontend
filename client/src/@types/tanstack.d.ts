import type { getRouter } from '../router'
import type { getRouter } from './router.tsx'
import type { createStart } from '@tanstack/react-start'

declare module '@tanstack/react-start' {
  interface Register {
    ssr: true
    router: Awaited<ReturnType<typeof getRouter>>
  }
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}

declare module '@tanstack/react-router' {
  interface FileRoutesByPath {
    '/': {
      id: '/'
      path: '/'
      fullPath: '/'
      preLoaderRoute: typeof IndexRouteImport
      parentRoute: typeof rootRouteImport
    }
    '/aboutus': {
      id: '/aboutus'
      path: '/aboutus'
      fullPath: '/aboutus'
      preLoaderRoute: typeof AboutusRouteImport
      parentRoute: typeof rootRouteImport
    }
    '/contact': {
      id: '/contact'
      path: '/contact'
      fullPath: '/contact'
      preLoaderRoute: typeof ContactRouteImport
      parentRoute: typeof rootRouteImport
    }
    '/ourclients': {
      id: '/ourclients'
      path: '/ourclients'
      fullPath: '/ourclients'
      preLoaderRoute: typeof OurclientsRouteImport
      parentRoute: typeof rootRouteImport
    }
    '/services/': {
      id: '/services/'
      path: '/services'
      fullPath: '/services/'
      preLoaderRoute: typeof ServicesIndexRouteImport
      parentRoute: typeof rootRouteImport
    }
    '/services/ManagementConsultancy': {
      id: '/services/ManagementConsultancy'
      path: '/services/ManagementConsultancy'
      fullPath: '/services/ManagementConsultancy'
      preLoaderRoute: typeof ServicesManagementConsultancyRouteImport
      parentRoute: typeof rootRouteImport
    }
    '/services/Auditandassurance/': {
      id: '/services/Auditandassurance/'
      path: '/services/Auditandassurance'
      fullPath: '/services/Auditandassurance/'
      preLoaderRoute: typeof ServicesAuditandassuranceIndexRouteImport
      parentRoute: typeof rootRouteImport
    }
    '/services/Auditandassurance/InternalAudit': {
      id: '/services/Auditandassurance/InternalAudit'
      path: '/services/Auditandassurance/InternalAudit'
      fullPath: '/services/Auditandassurance/InternalAudit'
      preLoaderRoute: typeof ServicesAuditandassuranceInternalAuditRouteImport
      parentRoute: typeof rootRouteImport
    }
    '/services/Auditandassurance/Nasreporting': {
      id: '/services/Auditandassurance/Nasreporting'
      path: '/services/Auditandassurance/Nasreporting'
      fullPath: '/services/Auditandassurance/Nasreporting'
      preLoaderRoute: typeof ServicesAuditandassuranceNasreportingRouteImport
      parentRoute: typeof rootRouteImport
    }
    '/services/BusinessServices/': {
      id: '/services/BusinessServices/'
      path: '/services/BusinessServices'
      fullPath: '/services/BusinessServices/'
      preLoaderRoute: typeof ServicesBusinessServicesIndexRouteImport
      parentRoute: typeof rootRouteImport
    }
    '/services/BusinessServices/ManagementAccounting': {
      id: '/services/BusinessServices/ManagementAccounting'
      path: '/services/BusinessServices/ManagementAccounting'
      fullPath: '/services/BusinessServices/ManagementAccounting'
      preLoaderRoute: typeof ServicesBusinessServicesManagementAccountingRouteImport
      parentRoute: typeof rootRouteImport
    }
    '/services/BusinessServices/Payroll': {
      id: '/services/BusinessServices/Payroll'
      path: '/services/BusinessServices/Payroll'
      fullPath: '/services/BusinessServices/Payroll'
      preLoaderRoute: typeof ServicesBusinessServicesPayrollRouteImport
      parentRoute: typeof rootRouteImport
    }
    '/services/CorporateFinance/': {
      id: '/services/CorporateFinance/'
      path: '/services/CorporateFinance'
      fullPath: '/services/CorporateFinance/'
      preLoaderRoute: typeof ServicesCorporateFinanceIndexRouteImport
      parentRoute: typeof rootRouteImport
    }
    '/services/CorporateFinance/DueDiligence': {
      id: '/services/CorporateFinance/DueDiligence'
      path: '/services/CorporateFinance/DueDiligence'
      fullPath: '/services/CorporateFinance/DueDiligence'
      preLoaderRoute: typeof ServicesCorporateFinanceDueDiligenceRouteImport
      parentRoute: typeof rootRouteImport
    }
    '/services/CorporateFinance/ProjectFinanceAndFinancialModeling': {
      id: '/services/CorporateFinance/ProjectFinanceAndFinancialModeling'
      path: '/services/CorporateFinance/ProjectFinanceAndFinancialModeling'
      fullPath: '/services/CorporateFinance/ProjectFinanceAndFinancialModeling'
      preLoaderRoute: typeof ServicesCorporateFinanceProjectFinanceAndFinancialModelingRouteImport
      parentRoute: typeof rootRouteImport
    }
  }
}