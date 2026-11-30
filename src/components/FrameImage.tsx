import { useState, type ReactNode } from 'react'
import { cn } from '../lib/utils'

interface FrameImageProps {
  src: string
  alt: string
  /** Tailwind aspect class, e.g. "aspect-[3/4]" */
  ratio?: string
  className?: string
  imgClassName?: string
  /** Above-the-fold images should not be lazy-loaded. */
  priority?: boolean
  fit?: 'cover' | 'contain'
  overlay?: ReactNode
  /** Shown inside the fallback plate when an image cannot be fetched. */
  fallbackLabel?: string
}

/**
 * A rectangular museum plate with a graceful, on-brand failure state: if an
 * artwork or product photograph cannot be fetched, the frame still reads as a
 * composed page of the catalogue instead of collapsing.
 */
export function FrameImage({
  src,
  alt,
  ratio = 'aspect-[3/4]',
  className,
  imgClassName,
  priority = false,
  fit = 'cover',
  overlay,
  fallbackLabel = 'Plate',
}: FrameImageProps) {
  const [failed, setFailed] = useState(false)

  return (
    <div className={cn('relative w-full overflow-hidden bg-parchment', ratio, className)}>
      {failed ? (
        <div className="paper-grain flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-parchment via-ivory to-stone/60 px-6 text-center">
          <span className="h-px w-8 bg-gold/70" aria-hidden="true" />
          <span className="font-serif text-lg italic text-ink/60">{fallbackLabel}</span>
          <span className="label text-ink/40">Image unavailable</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setFailed(true)}
          className={cn(
            'h-full w-full',
            fit === 'cover' ? 'object-cover' : 'object-contain',
            imgClassName,
          )}
        />
      )}
      {overlay}
    </div>
  )
}
