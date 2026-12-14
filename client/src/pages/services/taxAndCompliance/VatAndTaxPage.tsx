import { MonthlyPlanPromo } from '@/components/feature/services/monthlyPlanPromo'
import { ServiceArticle } from '@/components/feature/services/serviceArticle'

export function VatAndTaxPage() {
  return (
    <ServiceArticle
      title="VAT, TDS & Income Tax"
      after={
        <MonthlyPlanPromo
          title="Rather not think about tax deadlines at all?"
          lead="VAT and TDS fall due every month. With our monthly plan we file them for you, along with your books and annual returns."
        />
      }
    >
      <p>
        Tax rules change, and a missed return brings fines. We explain what applies to your business in plain
        Nepali, then prepare and file everything with IRD on time.
      </p>

      <h3>VAT</h3>
      <ul>
        <li>VAT registration, and advice on whether you need to register</li>
        <li>VAT returns prepared from your sales and purchase records</li>
        <li>Sales and purchase books kept in the format IRD expects</li>
      </ul>

      <h3>TDS</h3>
      <ul>
        <li>Working out the right TDS on salaries, rent, services and other payments</li>
        <li>TDS deposits and returns filed on time</li>
        <li>TDS certificates for the people you pay</li>
      </ul>

      <h3>Income tax</h3>
      <ul>
        <li>PAN registration for businesses and individuals</li>
        <li>Annual income tax returns and estimated tax returns</li>
        <li>Tax clearance certificates</li>
        <li>Replies to IRD notices and support during tax assessments</li>
      </ul>

      <h3>Not just for companies</h3>
      <p>
        Freelancers, doctors, consultants and shop owners need PAN, returns and tax clearance too. We help
        individuals as well as businesses, and no question is too basic.
      </p>
    </ServiceArticle>
  )
}
