import { useEffect, useState } from 'react'

const JITTER_PX = 8

interface HeaderScrollState {
  scrolled: boolean
  hidden: boolean
}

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
