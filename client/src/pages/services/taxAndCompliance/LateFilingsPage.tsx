import { MonthlyPlanPromo } from '@/components/feature/services/monthlyPlanPromo'
import { ServiceArticle } from '@/components/feature/services/serviceArticle'

export function LateFilingsPage() {
  return (
    <ServiceArticle
      title="Late Filings & Penalty Waivers"
      lead="Behind on your filings? We’ll help you fix it, confidentially."
      after={
        <MonthlyPlanPromo
          title="Never fall behind again"
          lead="Once you’re up to date, our monthly plan keeps every return on time, so fines don’t build up again."
        />
      }
    >
      <p>
        Late returns, missed OCR filings and messy records are more common than you think. Tell us where
        things stand. We’ll work out what’s pending, bring everything up to date and keep the fines as low as
        possible, without judgement.
      </p>

      <h3>What we fix</h3>
      <ul>
        <li>Overdue VAT, TDS and income tax returns</li>
        <li>Missed OCR annual filings and company updates</li>
        <li>Inactive companies that stopped filing</li>
        <li>Missing or incomplete books, rebuilt from bank statements and bills</li>
        <li>Unanswered IRD or OCR notices</li>
      </ul>

      <h3>Penalty waivers</h3>
      <p>
        From time to time, IRD and OCR offer schemes that waive or reduce fines for late filings. We check
        whether one applies to you, prepare the application and handle it from start to finish.
      </p>

      <h3>How it works</h3>
      <h4>1. Tell us what’s pending</h4>
      <p>
        Send your company name and PAN status. If you’re not sure what’s late, that’s fine: we’ll find out.
      </p>
      <h4>2. We list what’s due and agree the fee</h4>
      <p>You see every pending filing and the fee to fix it before we start.</p>
      <h4>3. We bring everything up to date</h4>
      <p>We prepare and file the backlog, apply for any waivers and keep you informed along the way.</p>

      <h3>Your information stays confidential</h3>
      <p>Whatever state your records are in, they stay between you and our team.</p>
    </ServiceArticle>
  )
}
