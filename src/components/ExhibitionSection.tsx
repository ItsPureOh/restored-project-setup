import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import type { Collection } from '../data/collections'
import { artworkById } from '../data/artworks'
import { productsByCollection } from '../data/products'
import { ArtworkJewelryComposition } from './ArtworkJewelryComposition'
import { EtsyLink } from './EtsyLink'
import { Reveal } from './Reveal'
import { cn } from '../lib/utils'

interface ExhibitionSectionProps {
  collection: Collection
  index: number
  /** `summary` is used on the index page, `feature` on the homepage. */
  variant?: 'feature' | 'summary'
}

/**
 * One numbered exhibition. Layout, image size and framing change per collection
 * so the homepage never reads as a repeated feature grid.
 */
export function ExhibitionSection({ collection, index, variant = 'feature' }: ExhibitionSectionProps) {
  const pieces = productsByCollection(collection.id)
  const cover = pieces[0]
  const artwork = artworkById(collection.coverArtworkId)
  const palette = collection.palette
  const reversed = index % 2 === 1
  const wide = collection.layout === 'full-bleed'
  const dark = collection.tone === 'dark'

  if (!cover) return null

  return (
    <section
      className="relative overflow-hidden"
      style={{ backgroundColor: palette.surface, color: palette.text }}
      aria-labelledby={`exhibition-${collection.id}`}
    >
      <div
        className="pointer-events-none absolute inset-0 paper-grain opacity-[0.18]"
        aria-hidden="true"
      />
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute select-none font-display leading-none',
          'text-[9rem] sm:text-[14rem] lg:text-[19rem]',
          reversed ? 'left-[-1rem] top-6' : 'right-[-1rem] top-6',
        )}
        style={{ color: palette.text, opacity: dark ? 0.05 : 0.045 }}
      >
        {collection.numeral}
      </div>

      <div className="relative mx-auto max-w-[1400px] px-5 py-20 sm:px-8 sm:py-24 lg:px-14 lg:py-28">
        <div
          className={cn(
            'grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16',
            variant === 'summary' && 'lg:items-start',
          )}
        >
          {/* Composition */}
          <Reveal
            className={cn(
              wide ? 'lg:col-span-7' : 'lg:col-span-6',
              reversed ? 'lg:order-2 lg:col-start-7' : 'lg:order-1',
            )}
          >
            <div className={cn('relative mx-auto max-w-[26rem] lg:max-w-none', reversed && 'lg:ml-auto lg:mr-0')}>
              <span
                aria-hidden="true"
                className="absolute -top-4 left-0 h-px w-full"
                style={{ backgroundColor: palette.line }}
              />
              <ArtworkJewelryComposition
                artwork={artwork}
                product={cover}
                framed={!wide}
                className="mt-4"
                parallax={variant === 'feature'}
              />
            </div>
          </Reveal>

          {/* Wall text */}
          <Reveal
            delay={0.12}
            className={cn(
              wide ? 'lg:col-span-5' : 'lg:col-span-5',
              reversed ? 'lg:order-1 lg:col-start-1 lg:pr-6' : 'lg:order-2 lg:col-start-8',
            )}
          >
            <div className="flex items-center gap-4">
              <span className="label-gold" style={{ color: palette.accent }}>
                Exhibition {collection.numeral}
              </span>
              <span className="h-px w-8" style={{ backgroundColor: palette.accent, opacity: 0.5 }} aria-hidden="true" />
              <span className="label" style={{ color: palette.muted }}>
                {collection.era}
              </span>
            </div>

            <h2
              id={`exhibition-${collection.id}`}
              className="mt-5 font-serif text-[clamp(2.1rem,4.6vw,3.6rem)] font-light leading-[1.02] tracking-[-0.015em]"
            >
              {collection.title}
            </h2>

            <p className="mt-4 max-w-md font-serif text-[19px] italic leading-[1.55]" style={{ color: palette.muted }}>
              {collection.subtitle}
            </p>

            <p className="mt-6 max-w-md font-sans text-[14px] font-light leading-[1.9]" style={{ color: palette.muted }}>
              {collection.statement}
            </p>

            {pieces.length > 0 ? (
              <ul className="mt-9 max-w-md" style={{ borderTop: `1px solid ${palette.line}` }}>
                {pieces.slice(0, 3).map((piece, pieceIndex) => (
                  <li key={piece.id} style={{ borderBottom: `1px solid ${palette.line}` }}>
                    <Link
                      to={`/treasures/${piece.slug}`}
                      className="group flex items-baseline justify-between gap-4 py-3.5 transition-colors duration-500"
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="label" style={{ color: palette.muted, opacity: 0.7 }}>
                          {String(pieceIndex + 1).padStart(2, '0')}
                        </span>
                        <span className="font-serif text-[17px] leading-none transition-opacity duration-500 group-hover:opacity-60">
                          {piece.name}
                        </span>
                      </span>
                      <span className="flex items-center gap-2">
                        <span className="hidden font-sans text-[9px] uppercase tracking-[0.26em] sm:inline" style={{ color: palette.muted, opacity: 0.75 }}>
                          {piece.category}
                        </span>
                        <ArrowUpRight
                          aria-hidden="true"
                          strokeWidth={1.25}
                          className="h-3 w-3 transition-transform duration-500 ease-exhibition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          style={{ color: palette.accent }}
                        />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : null}

            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
              <Link
                to={`/collections/${collection.slug}`}
                className="group inline-flex items-center gap-3 font-sans text-[10px] uppercase tracking-[0.3em]"
                style={{ color: palette.text }}
              >
                Enter the Exhibition
                <ArrowRight
                  aria-hidden="true"
                  strokeWidth={1.25}
                  className="h-3.5 w-3.5 transition-transform duration-500 ease-exhibition group-hover:translate-x-1"
                  style={{ color: palette.accent }}
                />
              </Link>
              <EtsyLink variant="text" tone={dark ? 'dark' : 'light'} ariaLabel="Explore the ADORIMMY Etsy shop (opens Etsy in a new tab)">
                Explore Our Etsy Shop
              </EtsyLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
