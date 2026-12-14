import type { IconType } from 'react-icons'
import { GrowthIcon, InsightsIcon, VerifiedIcon } from '@/icons'

export interface Value {
  title: string
  /** One line, used on the home page */
  summary: string
  description: string
  icon: IconType
}

/** What the firm stands for, taken from its own "Our Team" and "Our Philosophy" text. */
export const VALUES: Value[] = [
  {
    title: 'Integrity',
    summary: 'Integrity in our work, our commitments and our conduct',
    description:
      'The firm is devoted to integrity in its efforts, in its commitments to clients and its people, and in its conduct.',
    icon: VerifiedIcon,
  },
  {
    title: 'Clients first',
    summary: 'Clients first, with advice matched to your specific needs',
    description:
      'We put clients first and match every service to their specific needs, leading with ideas and doing the right thing.',
    icon: InsightsIcon,
  },
  {
    title: 'Always learning',
    summary: 'A team that keeps learning, so our expertise stays current',
    description:
      'We continually educate ourselves to improve our knowledge and technical expertise, and combine research with the best tools available.',
    icon: GrowthIcon,
  },
]

export interface TeamMember {
  name: string
  role: string
  /** Qualifications, e.g. "FCA" */
  credentials?: string
  /** Portrait; until it exists a placeholder is shown */
  photo?: string
}

/**
 * Shows "The team you'll work with" on the About page. Off while the names below are mock:
 * fill in the real team, then set to true. Portraits are optional; without one, initials are shown.
 */
export const SHOW_TEAM = false

/** MOCK: replace with the real team, their roles and portraits (see docs/photo-brief.md). */
export const TEAM: TeamMember[] = [
  { name: 'Partner name', role: 'Managing Partner', credentials: 'Chartered Accountant' },
  { name: 'Partner name', role: 'Partner, Audit & Assurance', credentials: 'Chartered Accountant' },
  { name: 'Partner name', role: 'Partner, Tax & Advisory', credentials: 'Chartered Accountant' },
  { name: 'Team member name', role: 'Manager, Business Services', credentials: 'Accountant' },
]
