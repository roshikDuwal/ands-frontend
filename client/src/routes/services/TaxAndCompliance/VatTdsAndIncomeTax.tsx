import { createFileRoute } from '@tanstack/react-router'
import { pageTitle } from '@/config/app.config'
import { VatAndTaxPage } from '@/pages/services/taxAndCompliance/VatAndTaxPage'

export const Route = createFileRoute('/services/TaxAndCompliance/VatTdsAndIncomeTax')({
  head: () => ({ meta: [{ title: pageTitle('VAT, TDS & Income Tax') }] }),
  component: VatAndTaxPage,
})
