import { PHOTO_SHOTS, type PhotoShotId } from '@/constants/content/photos.constants'
import { cn } from '@/utils/string/cn'

interface PhotoProps {
  shot: PhotoShotId
  /** Size and shape, e.g. "aspect-[4/3] rounded-2xl" */
  className?: string
  /** Above the fold: load immediately instead of lazily */
  priority?: boolean
  /** Use a specific image for this shot, e.g. one team member’s portrait */
  src?: string
  alt?: string
}

/**
 * A real photo from the shot list. Renders nothing until the photo is added in photos.constants.ts:
 * no placeholders and no stock imagery on the live site. Layouts that use it must look complete without it.
 */
export function Photo({ shot, className, priority = false, ...override }: PhotoProps) {
  const defaults = PHOTO_SHOTS[shot] as { alt: string; src?: string }
  const src = override.src ?? defaults.src
  const alt = override.alt ?? defaults.alt

  if (!src) return null

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      className={cn('object-cover', className)}
    />
  )
}
