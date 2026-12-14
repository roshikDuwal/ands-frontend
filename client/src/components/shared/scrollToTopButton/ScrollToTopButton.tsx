import { useScrolledPast } from '@/hooks/common/useScrolledPast'
import { ArrowUpIcon } from '@/icons'

const SHOW_AFTER_PX = 600

export function ScrollToTopButton() {
  const isVisible = useScrolledPast(SHOW_AFTER_PX)

  if (!isVisible) return null

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })}
      className="fixed right-5 bottom-[calc(max(1rem,env(safe-area-inset-bottom))+4.5rem)] z-30 grid size-12 animate-fade-in cursor-pointer place-items-center rounded-full bg-white text-brand-teal shadow-[0_8px_24px_-8px_rgb(0_0_0/0.35)] ring-1 ring-ink/10 transition-[background-color,color,translate] duration-200 hover:-translate-y-0.5 hover:bg-brand-teal hover:text-white active:scale-95 motion-reduce:animate-none motion-reduce:transition-none sm:right-6 sm:bottom-24"
    >
      <ArrowUpIcon className="size-6" />
    </button>
  )
}
