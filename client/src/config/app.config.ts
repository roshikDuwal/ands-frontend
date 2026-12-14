export const appConfig = {
  name: 'ANDS',
  fullName: 'A.N.D.S Consulting Group',
  description:
    'ANDS Consulting Group handles your accounts, tax and compliance in one place: bookkeeping, VAT, TDS, payroll, SSF and OCR filings, audit support and company registration for businesses across Nepal.',
  keywords:
    'ands nepal, ands consulting group, accounting firm nepal, bookkeeping nepal, vat filing nepal, tds, ssf, ocr filing, company registration nepal, tax consultant lalitpur, audit nepal',
  brandName: 'ANDS Consulting Group',
  tagline: 'One team for your accounts, tax and compliance. You know the fee before we start.',
  /** Shown next to the brand name, e.g. in the home hero */
  location: 'Lalitpur, Nepal',
  copyrightYear: 2022,
  /** MOCK: replace with the real ICAN firm registration number */
  registration: 'ICAN Firm Reg. No. 0000',

  contact: {
    email: 'ands.consult@gmail.com',
    primaryPhone: '+977-9840090620',
    phones: ['9843651620', '9864837989', '9840090620'],
    whatsapp: '9779840090620',
    officeHours: 'Sun–Fri, 10:00 AM – 5:00 PM',
    address: 'Kusunti-13, Lalitpur',
    /** MOCK: the directions link and map still point to the old Bhaktapur office; replace with Kusunti-13 */
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=27.6704107,85.4096544',
    mapEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3533.5170282663626!2d85.4096544!3d27.670410699999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb1ba8cf31dd5b%3A0xd6d8c2ff03de0a8c!2sThe%20Burger%20House%20and%20Crunchy%20Fried%20Chicken!5e0!3m2!1sen!2snp!4v1673888139736!5m2!1sen!2snp',
  },

  social: {
    facebook: 'https://www.facebook.com/andsconsult',
    /** MOCK: old Digital ShoutOut account; replace with the ANDS Instagram */
    instagram: 'https://www.instagram.com/digital.shoutout/',
  },
} as const

export const pageTitle = (title?: string) => (title ? `${title} | ${appConfig.name}` : appConfig.name)
