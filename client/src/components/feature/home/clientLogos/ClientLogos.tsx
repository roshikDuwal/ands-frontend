import { typography } from '@/components/common/typography'
import { CLIENTS, type Client } from '@/constants/content/clients.constants'
import {
  BusinessIcon,
  CompanyIcon,
  GrowthIcon,
  InsightsIcon,
  SavingsIcon,
  ShieldIcon,
  ShopIcon,
  StartupIcon,
  VerifiedIcon,
} from '@/icons'
import { cn } from '@/utils/string/cn'

/** MOCK: replace with the real number of clients before launch */
const CLIENT_COUNT = 100

/**
 * Strip of client logos under the hero, for trust at a glance. It scrolls slowly on its own.
 * It pauses on hover and keyboard focus.
 * With "reduce motion" it does not move: the logos wrap into centred rows instead.
 *
 * MOCK: the logos are generated from the sample clients in clients.constants.ts. Add a `logo`
 * file to a client there and its image is shown instead.
 */
export function ClientLogos() {
  return (
    <section aria-labelledby="client-logos-title" className="border-y border-line py-10 lg:py-12">
      <div className="page-container flex items-center justify-center gap-3">
        <h2 id="client-logos-title" className={cn(typography.h2, 'text-center text-balance text-ink')}>
          Trusted by <em className="text-brand-teal">{CLIENT_COUNT}+ businesses</em> across Nepal
        </h2>
      </div>

      {/* Edges fade out so logos glide in and out instead of being cut off */}
      <div className="group mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] motion-reduce:[mask-image:none]">
        <div
          className={cn(
            'flex w-max group-focus-within:[animation-play-state:paused] group-hover:[animation-play-state:paused] motion-safe:animate-marquee',
            'motion-reduce:page-container motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-6',
          )}
        >
          <LogoList />
          {/* Second copy makes the loop seamless; hidden from screen readers and when not moving */}
          <LogoList aria-hidden className="motion-reduce:hidden" />
        </div>
      </div>
    </section>
  )
}

function LogoList({ className, ...props }: { className?: string; 'aria-hidden'?: boolean }) {
  return (
    <ul
      className={cn(
        'flex shrink-0 items-center motion-reduce:flex-wrap motion-reduce:justify-center',
        className,
      )}
      {...props}
    >
      {CLIENTS.map((client, index) => (
        <li key={client.name} className="px-8 lg:px-10">
          <ClientLogo client={client} index={index} />
        </li>
      ))}
    </ul>
  )
}

function ClientLogo({ client, index }: { client: Client; index: number }) {
  if (client.logo) {
    return (
      <img
        src={client.logo}
        alt={client.name}
        className="h-10 w-auto max-w-40 object-contain opacity-60 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0"
      />
    )
  }

  // Placeholder logo until a real file exists: an icon mark plus a bold wordmark
  const MockMark = MOCK_MARKS[index % MOCK_MARKS.length]

  return (
    <span
      className="flex items-center gap-2.5 text-muted/70 transition-colors duration-300 hover:text-ink"
      title={client.name}
    >
      <MockMark className="size-8 shrink-0" aria-hidden />
      <span className="font-primary text-h4 font-semibold tracking-tight whitespace-nowrap" aria-hidden>
        {shortName(client.name)}
      </span>
      <span className="sr-only">{client.name}</span>
    </span>
  )
}

/** MOCK: icon marks for placeholder logos, one per client in order, so each looks like its own brand */
const MOCK_MARKS = [
  ShieldIcon,
  SavingsIcon,
  GrowthIcon,
  CompanyIcon,
  VerifiedIcon,
  InsightsIcon,
  StartupIcon,
  ShopIcon,
  BusinessIcon,
]

function shortName(name: string) {
  return name
    .replace(/^Sample\s+/, '')
    .replace(/\s*(Pvt\.?\s*)?Ltd\.?$/, '')
    .trim()
}
