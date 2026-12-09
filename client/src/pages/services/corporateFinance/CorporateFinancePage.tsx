import { ServiceOverview } from '@/components/feature/services/serviceOverview'
import { CORPORATE_FINANCE_SERVICES } from '@/constants/content/services.constants'

export function CorporateFinancePage() {
  return (
    <ServiceOverview title="Corporate Finance" services={CORPORATE_FINANCE_SERVICES}>
      <p>
        There are very few advisers who can provide the full spectrum of corporate finance advice to
        middle-market businesses both public and private – PP Pradhan &amp; Co’s Corporate Finance team can.
        <br />
        As a leading accounting firm, our Due Diligence team, backed up by our taxation and pensions
        specialists, provide due diligence to acquisitive companies, private equity investors, and
        banks.Allied to these teams we have specialist Valuations and Financial Modelling teams that both
        provide essential support to our growing clients.
        <br />
        Find out more about us and the clients we’ve cared for or call one of our service heads to find out
        more.
      </p>
    </ServiceOverview>
  )
}
