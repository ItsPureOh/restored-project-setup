import type { Artwork } from '../data/artworks'
import { cn } from '../lib/utils'

interface MuseumCaptionProps {
  artwork?: Artwork
  label?: string
  title: string
  meta?: string
  note?: string
  href?: string
  className?: string
  tone?: 'light' | 'dark'
}

/**
 * Museum-style artwork label: numeral, title, artist line, then the quiet note.
 * Deliberately small, deliberately uncentred.
 */
export function MuseumCaption({
  artwork,
  label,
  title,
  meta,
  note,
  href,
  className,
  tone = 'light',
}: MuseumCaptionProps) {
  const dark = tone === 'dark'

  return (
    <figcaption
      className={cn(
        'border-t pt-3',
        dark ? 'border-ivory/20 text-ivory' : 'border-ink/15 text-ink',
        className,
      )}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <span
          className={cn(
            'label',
            dark ? 'text-ivory/55' : 'text-ink/50',
          )}
        >
          {label ?? artwork?.artist ?? 'Exhibition plate'}
        </span>
        {artwork ? (
          <span className={cn('font-sans text-[10px] tracking-[0.18em]', dark ? 'text-ivory/40' : 'text-ink/40')}>
            {artwork.date}
          </span>
        ) : null}
      </div>

      <p className="mt-2 font-serif text-[17px] leading-snug">
        <span className={cn('italic', dark ? 'text-ivory' : 'text-ink')}>{title}</span>
        {meta ? (
          <span className={cn('ml-2 font-sans text-[11px] not-italic tracking-[0.12em]', dark ? 'text-ivory/50' : 'text-ink/50')}>
            {meta}
          </span>
        ) : null}
      </p>

      {artwork ? (
        <p className={cn('mt-1 font-sans text-[11px] font-light leading-relaxed', dark ? 'text-ivory/55' : 'text-ink/55')}>
          {artwork.artist}, <span className="italic">{artwork.title}</span>, {artwork.date}.{' '}
          {artwork.holder}.
        </p>
      ) : null}

      {note ? (
        <p
          className={cn(
            'mt-2 max-w-sm font-serif text-[14px] italic leading-relaxed',
            dark ? 'text-ivory/60' : 'text-ink/60',
          )}
        >
          {note}
        </p>
      ) : null}

      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            'mt-3 inline-block font-sans text-[9px] uppercase tracking-[0.28em] underline decoration-1 underline-offset-4 transition-colors duration-500',
            dark ? 'text-ivory/50 hover:text-ivory' : 'text-ink/45 hover:text-gold',
          )}
        >
          Source record
        </a>
      ) : null}
    </figcaption>
  )
}
