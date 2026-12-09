import { useEffect, useState } from 'react'

/** Ignore scroll changes smaller than this, so small finger jitters don't flicker the header */
const JITTER_PX = 8

interface HeaderScrollState {
  /** The page has moved away from the very top: show the compact header */
  scrolled: boolean
  /** The visitor is scrolling down past `hideAfter`: slide the header out of the way */
  hidden: boolean
}

/**
 * Drives the "smart" sticky header: it compacts once the page scrolls,
 * hides while reading downwards and comes back as soon as the visitor scrolls up.
 */
export function useHeaderScroll(hideAfter = 200): HeaderScrollState {
  const [state, setState] = useState<HeaderScrollState>({ scrolled: false, hidden: false })

  useEffect(() => {
    let lastY = window.scrollY
    let frame = 0

    const update = () => {
      frame = 0
      const y = window.scrollY
      const delta = y - lastY
      const moved = Math.abs(delta) > JITTER_PX
      if (moved) lastY = y

      setState((prev) => {
        const scrolled = y > JITTER_PX
        const hidden = moved ? delta > 0 && y > hideAfter : prev.hidden && y > hideAfter
        return prev.scrolled === scrolled && prev.hidden === hidden ? prev : { scrolled, hidden }
      })
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [hideAfter])

  return state
}
