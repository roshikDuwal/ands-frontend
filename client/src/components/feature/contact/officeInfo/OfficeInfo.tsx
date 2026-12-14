import type { ReactNode } from 'react'
import { Card } from '@/components/common/card'
import { typography } from '@/components/common/typography'
import { Photo } from '@/components/shared/photo'
import { appConfig } from '@/config/app.config'
import { ClockIcon, ExternalIcon, LocationIcon, PhoneIcon } from '@/icons'

const { contact } = appConfig

/**
 * Where to find the office and when it's open. Once a photo of the entrance exists (set `src` for
 * `officeEntrance` in photos.constants.ts), it appears above the details so visitors recognise it.
 */
export function OfficeInfo() {
  return (
    <div className="space-y-6">
      <Photo shot="officeEntrance" className="aspect-[4/3] w-full rounded-xl" />

      <Card as="dl" variant="muted" padding="lg" className={`space-y-6 ${typography.small}`}>
        <Detail icon={<LocationIcon className="size-5" aria-hidden />} term="Head office">
          {contact.address}
          <a
            href={contact.directionsUrl}
            target="_blank"
            rel="noreferrer"
            className="group mt-1 flex w-fit items-center gap-1 font-medium text-ink underline-offset-4 hover:text-brand-teal hover:underline"
          >
            Get directions
            <ExternalIcon
              className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
              aria-hidden
            />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </Detail>
        <Detail icon={<ClockIcon className="size-5" aria-hidden />} term="Office hours">
          {contact.officeHours}
        </Detail>
        <Detail icon={<PhoneIcon className="size-5" aria-hidden />} term="Phone">
          <ul className="space-y-0.5">
            {contact.phones.map((phone) => (
              <li key={phone}>
                <a href={`tel:${phone}`} className="hover:text-brand-teal hover:underline">
                  {phone}
                </a>
              </li>
            ))}
          </ul>
        </Detail>
      </Card>
    </div>
  )
}

function Detail({ icon, term, children }: { icon: ReactNode; term: string; children: ReactNode }) {
  return (
    <div className="flex gap-3">
      <span className="mt-0.5 shrink-0 text-brand-teal">{icon}</span>
      <div>
        <dt className="font-medium text-ink">{term}</dt>
        <dd className="mt-0.5 text-muted">{children}</dd>
      </div>
    </div>
  )
}
