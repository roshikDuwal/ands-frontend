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

export interface ProcessStep {
  title: string
  description: string
}

/** "How we work". DRAFT copy: confirm it matches how the firm really works. */
export const PROCESS_STEPS: ProcessStep[] = [
  {
    title: 'Understand',
    description:
      'We start by learning how your business works, where the risks are and what you want to achieve.',
  },
  {
    title: 'Plan',
    description: 'We agree a clear scope and timeline with you before any work begins.',
  },
  {
    title: 'Deliver',
    description: 'Our team does the work, keeps you updated and raises issues early, not at the end.',
  },
  {
    title: 'Advise',
    description: 'We explain what the results mean for you and how to improve, not just hand over a report.',
  },
]
