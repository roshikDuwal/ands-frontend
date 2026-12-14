import type { IconType } from 'react-icons'
import {
  CompanyIcon,
  DeadlineIcon,
  DormantIcon,
  FeeIcon,
  LanguageIcon,
  LockIcon,
  ProfessionalIcon,
  ShieldIcon,
  ShopIcon,
  StartupIcon,
  TeamIcon,
} from '@/icons'
import { CLIENT_SECTORS } from './clientSectors.constants'

export interface Stat {
  value: string
  label: string
}

/** Figures in the home hero */
export const HOME_STATS: Stat[] = [
  /** MOCK: replace with the real number of years in practice */
  { value: '10+', label: 'Years in practice' },
  /** MOCK: replace with the real number of clients */
  { value: '150+', label: 'Clients served' },
  { value: String(CLIENT_SECTORS.length), label: 'Core industries' },
]

/** What the free compliance check looks at: shown in the card beside the home hero */
export const HERO_CHECK_ITEMS = [
  { title: 'VAT returns', detail: 'Filed and up to date?' },
  { title: 'TDS deposits and returns', detail: 'Deducted, deposited and reported?' },
  { title: 'SSF and payroll', detail: 'Staff registered and contributions paid?' },
  { title: 'Income tax and tax clearance', detail: 'Annual return filed?' },
  { title: 'OCR annual filings', detail: 'Company records current?' },
] as const

/**
 * "Behind on your filings?": for visitors who stay away because of late filings or messy records.
 * From the client's answers: fear of fines and of being judged is a main reason people don't get in touch.
 */
export const FILING_RESCUE = {
  eyebrow: 'Behind on your filings?',
  title: 'We’ll help you fix it, confidentially.',
  lead: 'Late returns and messy records are more common than you think. Tell us where things stand and we’ll sort it out with you, without judgement.',
  problems: [
    'Late VAT, TDS or income tax returns',
    'Missed OCR annual filings',
    'Fines and penalty waiver applications',
    'Missing or messy books and records',
  ],
} as const

export interface Reason {
  title: string
  description: string
  icon: IconType
  /** Hidden from the site until the client confirms it is offered to every client */
  needsConfirmation?: boolean
}

/** Why choose ANDS over other consultants. From the client's answers to "Why should customers choose you?" */
export const WHY_ANDS: Reason[] = [
  {
    title: 'One team for everything',
    description:
      'Registration, bookkeeping, VAT, TDS, payroll, SSF, OCR and audit support from one firm, so you don’t juggle several consultants.',
    icon: TeamIcon,
  },
  {
    title: 'You know the fee before we start',
    description: 'A written agreement and a clear fee up front. No hidden charges.',
    icon: FeeIcon,
  },
  {
    title: 'Rules explained in plain Nepali',
    description: 'We tell you what applies to your business and why, without the jargon.',
    icon: LanguageIcon,
  },
  {
    title: 'We track your deadlines',
    description: 'VAT, TDS and SSF fall due all year. We keep track and file on time, so you don’t have to.',
    icon: DeadlineIcon,
  },
  {
    title: 'Your records stay confidential',
    description: 'Your financial information is handled by our team only and never shared.',
    icon: LockIcon,
  },
  {
    title: 'If our mistake causes a penalty, we pay it',
    description: 'We stand behind our work. A fine caused by an error on our side is ours to pay, not yours.',
    icon: ShieldIcon,
    /** DRAFT: appears in two draft client agreements; confirm ANDS offers it to everyone before showing it */
    needsConfirmation: true,
  },
]

export interface Myth {
  myth: string
  fact: string
}

/**
 * Common misconceptions, each with the answer. DRAFT: from the client's answers,
 * which note these are typical for firms like ANDS; swap in what clients actually say.
 */
export const MYTHS: Myth[] = [
  {
    myth: 'I only need an accountant at year end.',
    fact: 'VAT, TDS and SSF have deadlines all year. Missing them brings fines.',
  },
  {
    myth: 'No income means nothing to file.',
    fact: 'Inactive companies must file too, or penalties build up.',
  },
  {
    myth: 'Consultants are only for big companies.',
    fact: 'Freelancers, doctors, shops and startups need PAN, filings and tax clearance too. We work with all of them.',
  },
  {
    myth: 'Doing it myself saves money.',
    fact: 'Late fines and penalties often cost more than our fee.',
  },
]

export interface Audience {
  title: string
  description: string
  icon: IconType
}

/** Who ANDS works with: answers "Is my business too small?" */
export const AUDIENCES: Audience[] = [
  {
    title: 'Shops and small businesses',
    description: 'Bookkeeping, VAT returns and tax filings handled every month.',
    icon: ShopIcon,
  },
  {
    title: 'Freelancers and professionals',
    description: 'Doctors, consultants and freelancers: PAN, income tax and tax clearance.',
    icon: ProfessionalIcon,
  },
  {
    title: 'Startups',
    description: 'Company registration, PAN and VAT, and a clean start on your books.',
    icon: StartupIcon,
  },
  {
    title: 'Inactive companies',
    description: 'Not trading yet, or paused? You still have filings due. We keep you compliant.',
    icon: DormantIcon,
  },
  {
    title: 'Growing companies',
    description: 'Payroll, SSF, audit support and advice as your team and turnover grow.',
    icon: CompanyIcon,
  },
]

export interface ProcessStep {
  title: string
  description: string
}

/** "How we work", from the free check to every deadline met. DRAFT copy: confirm it matches how the firm works. */
export const PROCESS_STEPS: ProcessStep[] = [
  {
    title: 'Free check',
    description: 'Send your company name and PAN status on WhatsApp. We tell you what’s pending, for free.',
  },
  {
    title: 'Agree the fee',
    description: 'You get a written agreement and a clear fee before any work begins.',
  },
  {
    title: 'We handle it',
    description: 'We prepare and file with IRD, OCR, SSF and the labour office, and keep you updated.',
  },
  {
    title: 'Stay on track',
    description: 'We track every deadline through the year, so nothing is missed and no fines pile up.',
  },
]
