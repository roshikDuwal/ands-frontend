import { typography } from '@/components/common/typography'
import { PHOTO_SHOTS, type PhotoShotId } from '@/constants/content/photos.constants'
import { CameraIcon } from '@/icons'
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
  /** Show the shot description on the placeholder; turn off for small images */
  labelled?: boolean
}

/**
 * A photo from the shot list. Shows a clearly labelled placeholder until the real photo is added
 * in photos.constants.ts, so the layout is final now and no stock imagery is ever used.
 */
export function Photo({ shot, className, priority = false, labelled = true, ...override }: PhotoProps) {
  const defaults = PHOTO_SHOTS[shot] as { title: string; alt: string; src?: string }
  const { title } = defaults
  const src = override.src ?? defaults.src
  const alt = override.alt ?? defaults.alt

  if (src) {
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

  return (
    <div
      role="img"
      aria-label={`Photo coming soon: ${alt}`}
      className={cn(
        'relative grid place-items-center overflow-hidden bg-brand-teal-light',
        // Faint ruled lines, like a ledger page
        'bg-[repeating-linear-gradient(0deg,transparent_0_31px,rgb(27_94_107/0.08)_31px_32px)]',
        className,
      )}
    >
      <div className="flex max-w-64 flex-col items-center gap-2 p-6 text-center">
        <CameraIcon className="size-8 text-brand-teal/70" aria-hidden />
        {labelled && (
          <>
            <p className={`${typography.eyebrow} text-brand-teal`}>Photo placeholder</p>
            <p className={`${typography.small} text-muted`}>{title}</p>
          </>
        )}
      </div>
    </div>
  )
}
