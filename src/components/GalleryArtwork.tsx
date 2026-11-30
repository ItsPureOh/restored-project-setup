import { useId, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import type { Artwork } from '../data/artworks'
import type { Product } from '../data/products'
import { collectionById } from '../data/collections'
import { ArtworkJewelryComposition, type CompositionMode } from './ArtworkJewelryComposition'
import { MuseumCaption } from './MuseumCaption'
import { EtsyLink } from './EtsyLink'
import { cn, pad } from '../lib/utils'

const MODES: { id: CompositionMode; label: string }[] = [
  { id: 'painting', label: 'The painting' },
  { id: 'composite', label: 'The composition' },
  { id: 'product', label: 'The piece' },
]

interface GalleryArtworkProps {
  artwork: Artwork
  product: Product
  index: number
  total: number
  reverse?: boolean
}

/**
 * A single wall of the gallery: the painting, the composition, and the real
 * object, each reachable with one tap. The hotspot is a button — never a
 * hover-only affordance — so keyboard and touch visitors get the same content.
 */
export function GalleryArtwork({ artwork, product, index, total, reverse = false }: GalleryArtworkProps) {
  const [mode, setMode] = useState<CompositionMode>('composite')
  const [hotspotOpen, setHotspotOpen] = useState(false)
  const hotspotId = useId()
  const collection = collectionById(product.collectionId)

  return (
    <article className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
      <div className={cn('lg:col-span-7', reverse && 'lg:order-2 lg:col-start-6')}>
        <div className="flex items-baseline justify-between border-b border-ink/15 pb-3">
          <span className="label text-ink/55">
            Plate {pad(index + 1)} / {pad(total)}
          </span>
          <Link
            to={`/collections/${collection.slug}`}
            className="label text-ink/40 transition-colors duration-500 hover:text-gold"
          >
            {collection.title}
          </Link>
        </div>

        <div className="relative mt-6 px-1">
          <ArtworkJewelryComposition
            artwork={artwork}
            product={product}
            mode={mode}
            priority={index === 0}
            className="mx-auto max-w-[38rem]"
          />

          {mode === 'composite' ? (
            <div
              className="absolute left-[57%] top-[25%] z-30"
              onKeyDown={(event) => {
                if (event.key === 'Escape') setHotspotOpen(false)
              }}
            >
              <button
                type="button"
                onClick={() => setHotspotOpen((value) => !value)}
                aria-expanded={hotspotOpen}
                aria-controls={hotspotId}
                className="group relative flex h-10 w-10 items-center justify-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                <span className="absolute inset-0 rounded-full border border-gold/70 bg-ivory/70 backdrop-blur-[1px] transition-colors duration-500 group-hover:bg-ivory" />
                <span className="absolute inset-2 rounded-full border border-gold/30" aria-hidden="true" />
                <span className="relative h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
                <span className="sr-only">
                  {hotspotOpen ? 'Hide details for' : 'Show details for'} {product.name}
                </span>
              </button>

              <AnimatePresence>
                {hotspotOpen ? (
                  <motion.div
                    id={hotspotId}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute left-1/2 top-full z-40 mt-3 w-[15rem] -translate-x-1/2 border border-ink/15 bg-ivory p-4 shadow-plate"
                  >
                    <p className="label text-ink/45">{product.category}</p>
                    <p className="mt-2 font-serif text-[19px] leading-tight">{product.name}</p>
                    <p className="mt-1 font-sans text-[10px] uppercase tracking-[0.2em] text-ink/45">
                      {collection.numeral}. {collection.title}
                    </p>
                    <div className="mt-3 flex flex-col gap-2 border-t border-ink/12 pt-3">
                      <Link
                        to={`/treasures/${product.slug}`}
                        className="inline-flex items-center gap-1.5 font-sans text-[9px] uppercase tracking-[0.24em] text-ink hover:text-gold"
                      >
                        View the piece
                        <ArrowUpRight aria-hidden="true" strokeWidth={1.25} className="h-3 w-3" />
                      </Link>
                      <EtsyLink href={product.etsyUrl} variant="text" className="w-fit text-[9px]">
                        View on Etsy
                      </EtsyLink>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          ) : null}
        </div>

        <div
          role="group"
          aria-label={`Display mode for ${product.name}`}
          className="mt-6 grid grid-cols-3 border border-ink/15"
        >
          {MODES.map((item) => {
            const active = mode === item.id
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setMode(item.id)}
                className={cn(
                  'border-r border-ink/15 px-2 py-3 font-sans text-[9px] uppercase tracking-[0.18em] transition-colors duration-500 last:border-r-0',
                  active ? 'bg-ink text-ivory' : 'text-ink/55 hover:bg-parchment/50 hover:text-ink',
                )}
              >
                {item.label}
              </button>
            )
          })}
        </div>
        <p className="mt-3 font-sans text-[9px] uppercase tracking-[0.2em] text-ink/35">
          {mode === 'painting'
            ? 'Original artwork — public domain reproduction'
            : mode === 'composite'
              ? 'Editorial illustration — not a photograph of the piece worn'
              : 'Product photograph — unaltered'}
        </p>
      </div>

      <div className={cn('lg:col-span-4 lg:col-start-9', reverse && 'lg:order-1 lg:col-start-1')}>
        <MuseumCaption artwork={artwork} label="Artwork" title={artwork.title} href={artwork.sourceUrl} />

        <div className="mt-8 border-t border-ink/15 pt-6">
          <p className="label text-ink/45">Jewellery</p>
          <h3 className="mt-3 font-serif text-[clamp(1.6rem,2.6vw,2.2rem)] font-light leading-[1.1]">
            <Link to={`/treasures/${product.slug}`} className="transition-colors duration-500 hover:text-gold">
              {product.name}
            </Link>
          </h3>
          <p className="mt-3 font-serif text-[16px] italic leading-[1.6] text-ink/60">
            {product.subtitle}
          </p>
          <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-2">
            {product.styleTags.slice(0, 3).map((tag) => (
              <li
                key={tag}
                className="border border-ink/15 px-2.5 py-1.5 font-sans text-[8px] uppercase tracking-[0.2em] text-ink/55"
              >
                {tag}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link to={`/treasures/${product.slug}`} className="editorial-link">
              View the piece
              <ArrowUpRight aria-hidden="true" strokeWidth={1.25} className="h-3 w-3" />
            </Link>
            <EtsyLink href={product.etsyUrl} variant="text">
              View on Etsy
            </EtsyLink>
          </div>
        </div>
      </div>
    </article>
  )
}
