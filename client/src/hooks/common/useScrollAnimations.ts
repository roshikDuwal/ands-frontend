import { useEffect } from 'react'
import AOS from 'aos'

let initialised = false

/**
 * Drives the `data-aos="..."` scroll animations. Call it from each page that uses them.
 *
 * It must run from the page itself, not the layout: pages are code-split, so the layout
 * hydrates first, and AOS adding classes to a page's server-rendered HTML before that
 * page hydrates would cause a hydration mismatch. A page's effect runs only after the
 * page has hydrated.
 */
export function useScrollAnimations(): void {
  useEffect(() => {
    if (!initialised) {
      AOS.init({ duration: 1000 })
      initialised = true
    } else {
      // Pick up the elements of a page reached by client-side navigation
      AOS.refreshHard()
    }
  }, [])
}
