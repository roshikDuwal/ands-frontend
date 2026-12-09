export const appConfig = {
  name: 'ANDS',
  fullName: 'Accounting and Digital Shoutout',
  description: 'Digital ShoutOut is a social media content creating agency.',
  keywords: 'ands nepal, accounting and digital shoutout, accounting, digital shoutout',
  /** Name shown in the header, footer and copyright, matching the logo */
  brandName: 'ANDS Consulting Group',
  /** The core promise; used in the footer */
  tagline: 'Your finances and compliance, in order, so you can run your business without the stress.',
  copyrightYear: 2022,
  /** MOCK: replace with the firm's real ICAN registration */
  registration: 'ICAN Firm Reg. No. 0000',

  contact: {
    email: 'ands.consult@gmail.com',
    primaryPhone: '+977-9840090620',
    phones: ['9843651620', '9864837989', '9840090620'],
    /** MOCK: replace with the real WhatsApp number, digits only with country code */
    whatsapp: '9779840090620',
    /** MOCK: replace with the real office hours */
    officeHours: 'Sun–Fri, 10:00 AM – 5:00 PM',
    address: 'Sallahghari, Bhaktapur (Near Burger House)',
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=27.6704107,85.4096544',
    mapEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3533.5170282663626!2d85.4096544!3d27.670410699999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb1ba8cf31dd5b%3A0xd6d8c2ff03de0a8c!2sThe%20Burger%20House%20and%20Crunchy%20Fried%20Chicken!5e0!3m2!1sen!2snp!4v1673888139736!5m2!1sen!2snp',
  },

  social: {
    facebook: 'https://www.facebook.com/andsconsult',
    instagram: 'https://www.instagram.com/digital.shoutout/',
  },
} as const

/** Builds a page <title>, e.g. "About Us | ANDS". */
export const pageTitle = (title?: string) => (title ? `${title} | ${appConfig.name}` : appConfig.name)
