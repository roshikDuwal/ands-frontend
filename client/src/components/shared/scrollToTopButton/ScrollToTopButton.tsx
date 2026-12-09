import { useScrolledPast } from '@/hooks/common/useScrolledPast'
import { ArrowUpIcon } from '@/icons'

const SHOW_AFTER_PX = 250

export function ScrollToTopButton() {
  const isVisible = useScrolledPast(SHOW_AFTER_PX)

  if (!isVisible) return null

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })}
      className="fixed right-6 bottom-9 z-30 animate-bob cursor-pointer rounded-[20px] bg-white p-2.5 text-black shadow-[0_0_5px_-1px_black] transition-colors duration-300 ease-in hover:bg-red-600 hover:text-white"
    >
      <ArrowUpIcon className="size-6" />
    </button>
  )
}
