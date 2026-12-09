import { Link, useNavigate, useSearch } from '@tanstack/react-router'
import { Card } from '@/components/common/card'
import { typography } from '@/components/common/typography'
import { CLIENT_SECTORS, type SectorId } from '@/constants/content/clientSectors.constants'
import { CLIENTS, type Client } from '@/constants/content/clients.constants'
import { SERVICES_NAV } from '@/constants/navigation.constants'
import { cn } from '@/utils/string/cn'


const SERVICE_PAGES = new Map(SERVICES_NAV.flatMap((category) => [category, ...(category.children ?? [])])
    .filter((item) => item.to)
    .map((item) => [item.label, item.to as string]),
)

const chip = [
  `inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 ${typography.small} font-medium whitespace-nowrap`,
  'transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-teal motion-reduce:transition-none',
].join(' ')


export function ClientDirectory() {
  const search = useSearch({ from: '/ourclients' })
  const navigate = useNavigate({ from: '/ourclients' })

  // Only trust known industries, whatever is in the URL
  const active = CLIENT_SECTORS.find((item) => item.id === search.sector)
  const sector = active?.id
  const visible = sector ? CLIENTS.filter((client) => client.sector === sector) : CLIENTS

  const select = (id?: SectorId) =>
    navigate({ search: id ? { sector: id } : {}, replace: true, resetScroll: false })

  return (
    <section >
      <div className="page-container">
        <Card variant="muted" padding="lg" className="mt-8 flex gap-5" aria-live="polite">
          {active && (
            <active.icon className="mt-1 size-10 shrink-0 text-brand-teal max-sm:hidden" aria-hidden />
          )}
          <div className="min-w-0">
            <h2 className={`${typography.h3} text-ink`}>{active ? active.title : 'All clients'}</h2>
            <p className={`mt-2 max-w-[70ch] ${typography.body} text-muted`}>
              {active
                ? active.description
                : `We currently work with ${CLIENTS.length} organisations across ${CLIENT_SECTORS.length} industries. Choose an industry to see who we work with and what we do for them.`}
            </p>
            <p className={`mt-3 ${typography.small} font-medium text-brand-teal`}>
              Showing {visible.length} {visible.length === 1 ? 'client' : 'clients'}
            </p>
          </div>
        </Card>

        <div
          role="group"
          aria-label="Filter clients by industry"
          className="-mx-4 flex [scrollbar-width:none] gap-2 overflow-x-auto px-4 pb-2 pt-8 sm:mx-0 sm:flex-wrap sm:px-0"
        >
          <FilterChip pressed={!sector} count={CLIENTS.length} onClick={() => select()}>
            All industries
          </FilterChip>
          {CLIENT_SECTORS.map((item) => (
            <FilterChip
              key={item.id}
              pressed={sector === item.id}
              count={CLIENTS.filter((client) => client.sector === item.id).length}
              onClick={() => select(item.id)}
            >
              {item.shortTitle}
            </FilterChip>
          ))}
        </div>

        <ul key={sector ?? 'all'} className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {visible.map((client) => (
            <li key={client.name} className="animate-fade-in motion-reduce:animate-none">
              <ClientCard client={client} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function FilterChip({
  pressed,
  count,
  onClick,
  children,
}: {
  pressed: boolean
  count: number
  onClick: () => void
  children: string
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={cn(
        chip,
        pressed
          ? 'border-brand-teal bg-brand-teal text-white'
          : 'border-ink/15 bg-white text-ink hover:border-brand-teal hover:text-brand-teal',
      )}
    >
      {children}
      <span
        className={cn(
          `rounded-full px-1.5 ${typography.caption} tabular-nums`,
          pressed ? 'bg-white/20 text-white' : 'bg-panel text-muted',
        )}
      >
        {count}
      </span>
    </button>
  )
}

function ClientCard({ client }: { client: Client }) {
  const sector = CLIENT_SECTORS.find((item) => item.id === client.sector)

  return (
    <Card as="article" hover="highlight" className="flex h-full flex-col">
      <div className="flex items-center gap-4">
        {client.logo ? (
          <img src={client.logo} alt="" className="size-12 shrink-0 rounded-xl object-contain" />
        ) : (
          <span
            className={`grid size-12 shrink-0 place-items-center rounded-xl bg-brand-teal-light ${typography.label} text-brand-teal`}
            aria-hidden
          >
            {initials(client.name)}
          </span>
        )}
        <div className="min-w-0">
          <h3 className={`${typography.h4} text-ink`}>{client.name}</h3>
          <p className={`${typography.caption} text-muted`}>
            {sector?.shortTitle}
            {client.since && ` · Client since ${client.since}`}
          </p>
        </div>
      </div>

      <div className="mt-auto pt-6">
        <p className={`mb-2 ${typography.caption} font-semibold text-muted`}>What we do for them</p>
        <ul className="flex flex-wrap gap-2">
          {client.services.map((service) => {
            const to = SERVICE_PAGES.get(service)
            const tag = `inline-flex min-h-8 items-center rounded-full px-3 ${typography.caption} font-medium`
            return (
              <li key={service}>
                {to ? (
                  <Link
                    to={to}
                    className={`${tag} bg-brand-teal-light text-brand-teal transition-colors hover:bg-brand-teal hover:text-white`}
                  >
                    {service}
                  </Link>
                ) : (
                  <span className={`${tag} bg-panel text-ink`}>{service}</span>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </Card>
  )
}

/** "Sample Beverages Pvt. Ltd." → "SB" */
function initials(name: string) {
  return name
    .split(/\s+/)
    .filter((word) => /^[A-Za-z]/.test(word))
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join('')
}
