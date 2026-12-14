import { MonthlyPlanPromo } from '@/components/feature/services/monthlyPlanPromo'
import { ServiceArticle } from '@/components/feature/services/serviceArticle'

export function CompanyRegistrationPage() {
  return (
    <ServiceArticle
      title="Company Registration"
      after={
        <MonthlyPlanPromo
          title="Start compliant, and stay that way"
          lead="A new company has filings due from its first month. Our monthly plan keeps your books and returns in order from day one."
        />
      }
    >
      <p>
        We handle every step of registering your business, from OCR to IRD, and set up your books and filings
        correctly from the start. You know the fee before we begin.
      </p>

      <h3>What we handle</h3>
      <ul>
        <li>Choosing the right structure: private limited company, partnership or sole proprietorship</li>
        <li>Name approval and company registration with the Office of the Company Registrar (OCR)</li>
        <li>Memorandum and articles of association</li>
        <li>PAN and VAT registration with IRD</li>
        <li>Local ward registration</li>
        <li>Labour and SSF registration if you’ll have staff</li>
        <li>Documents for opening your business bank account</li>
      </ul>

      <h3>After you’re registered</h3>
      <p>
        Registration is only the start. Returns can fall due straight away, even before you have income. We
        set up your books and tell you exactly what applies to you and when, so nothing is missed in your
        first year.
      </p>

      <h3>What you’ll need</h3>
      <ul>
        <li>Citizenship copies and photos of the owners and directors</li>
        <li>Your proposed company name, with one or two alternatives</li>
        <li>Your business address and what the business will do</li>
      </ul>
      <p>We’ll confirm the full list for your case during the free compliance check.</p>
    </ServiceArticle>
  )
}
