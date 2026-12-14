import { ServiceArticle } from '@/components/feature/services/serviceArticle'
import { MONTHLY_PLAN } from '@/constants/content/services.constants'

export function MonthlyAccountingPage() {
  return (
    <ServiceArticle title={MONTHLY_PLAN.title}>
      <p>
        One team keeps your books, files your returns and tracks every deadline, every month, for one agreed
        fee. You run your business; we keep it compliant.
      </p>

      <h3>What’s included</h3>
      <ul>
        <li>Bookkeeping: sales, purchases, expenses and bank records kept up to date</li>
        <li>VAT returns prepared and filed on time</li>
        <li>TDS deducted correctly, deposited and reported</li>
        <li>Payroll, SSF contributions and staff salary tax</li>
        <li>Annual income tax return and tax clearance</li>
        <li>OCR annual filings for your company</li>
        <li>Year-end accounts, ready for your auditor</li>
        <li>Reminders before every deadline, and answers when IRD or OCR get in touch</li>
      </ul>
      <p>
        Exactly what we cover is set out in your agreement, so you know what you’re getting from the start.
      </p>

      <h3>Who it’s for</h3>
      <ul>
        <li>Shops, trading and service businesses that are registered for VAT</li>
        <li>Startups that want their books right from the first month</li>
        <li>Companies with staff on payroll and SSF</li>
        <li>Inactive companies that still need to file to avoid fines</li>
      </ul>

      <h3>How it works</h3>
      <h4>1. Free compliance check</h4>
      <p>Send us your company name and PAN status. We tell you what’s pending, for free.</p>
      <h4>2. A fixed monthly fee</h4>
      <p>We agree the scope and fee in writing before any work begins. No hidden charges.</p>
      <h4>3. Send us your documents each month</h4>
      <p>Bills, invoices and bank statements, in whatever form is easiest for you.</p>
      <h4>4. We file and keep you updated</h4>
      <p>We prepare and file everything on time and tell you what was filed and what’s coming up.</p>

      <h3>What it costs</h3>
      <p>
        Plans start from <strong>{MONTHLY_PLAN.feeFrom}</strong>. {MONTHLY_PLAN.feeNote}
      </p>
    </ServiceArticle>
  )
}
