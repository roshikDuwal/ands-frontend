import { useEffect, useRef, useState, type ReactNode } from 'react'
import { usePrefersReducedMotion } from '@/hooks/common/usePrefersReducedMotion'
import { cn } from '@/utils/string/cn'

/** How far before the banner scrolls into view a lazy video starts downloading. */
const LAZY_ROOT_MARGIN = '400px'

interface VideoBannerProps {
  src: string
  /** Still frame shown until the video plays, and instead of it when motion is reduced. */
  poster: string
  /**
   * `eager` for banners at the top of a page, `lazy` for ones further down:
   * a lazy video isn't downloaded until the visitor scrolls near it.
   */
  loading?: 'eager' | 'lazy'
  /** Tailwind height class, e.g. "h-[40vh]" */
  heightClassName?: string
  className?: string
  children?: ReactNode
}

/** Full-width looping, muted background video with optional centred content on top. */
export function VideoBanner({
  src,
  poster,
  loading = 'lazy',
  heightClassName = 'h-[40vh]',
  className,
  children,
}: VideoBannerProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const reduceMotion = usePrefersReducedMotion()
  const [isNearViewport, setIsNearViewport] = useState(loading === 'eager')

  // Lazy banners: start loading once the banner is about to scroll into view
  useEffect(() => {
    const video = videoRef.current
    if (isNearViewport || !video) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setIsNearViewport(true)
          observer.disconnect()
        }
      },
      { rootMargin: LAZY_ROOT_MARGIN },
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [isNearViewport])

  // Start or stop playback when loading begins or the motion preference changes
  useEffect(() => {
    const video = videoRef.current
    if (!video || !isNearViewport) return
    if (reduceMotion) {
      video.pause()
    } else {
      // Rejected if the browser blocks autoplay; the poster stays visible, which is fine
      video.play().catch(() => {})
    }
  }, [isNearViewport, reduceMotion])

  // With reduced motion, a lazy video is never downloaded: the poster is enough
  const shouldLoad = isNearViewport && !(reduceMotion && loading === 'lazy')

  return (
    <section
      className={cn(
        'relative isolate flex w-full items-center justify-center overflow-hidden tracking-[1px]',
        heightClassName,
        className,
      )}
    >
      <video
        ref={videoRef}
        className="absolute inset-0 -z-10 size-full object-cover"
        src={shouldLoad ? src : undefined}
        poster={poster}
        preload={loading === 'eager' ? 'auto' : 'none'}
        autoPlay={!reduceMotion}
        loop
        muted
        playsInline
        aria-hidden
      />
      {children && <div className="text-center">{children}</div>}
    </section>
  )
}
