import type { Artwork } from '../data/artworks'
import type { Product } from '../data/products'
import { FrameImage } from './FrameImage'
import { MuseumCaption } from './MuseumCaption'

interface ArtworkComparisonProps {
  artwork: Artwork
  product: Product
  tone?: 'light' | 'dark'
}

/**
 * Diptych: painting on the left, unaltered product photograph on the right,
 * with a hairline between them. Used where an overlapping composite would
 * distort the jewellery instead of honouring it.
 */
export function ArtworkComparison({ artwork, product }: ArtworkComparisonProps) {
  return (
    <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-2 md:gap-0">
      <figure className="md:pr-10 lg:pr-14">
        <div className="border border-ink/10 bg-[#F8F5EE] p-2.5 shadow-plate sm:p-4">
          <FrameImage
            src={artwork.image}
            alt={`${artwork.title} by ${artwork.artist}, ${artwork.date}. Public domain reproduction.`}
            ratio={artwork.aspect}
            fit="cover"
          />
        </div>
        <MuseumCaption artwork={artwork} label="Artwork" title={artwork.title} href={artwork.sourceUrl} className="mt-4" />
      </figure>

      <div className="relative md:border-l md:border-ink/12 md:pl-10 lg:pl-14">
        <figure>
          <div className="border border-ink/10 bg-[#F8F5EE] p-2.5 shadow-plate sm:p-4">
            <FrameImage
              src={product.plate.src}
              alt={product.plate.alt}
              ratio={product.plate.aspect}
              fit={product.plate.fit}
            />
          </div>
          <figcaption className="mt-4 border-t border-ink/15 pt-3">
            <div className="flex items-baseline justify-between gap-4">
              <span className="label text-ink/50">The piece</span>
              <span className="label text-ink/35">Unretouched</span>
            </div>
            <p className="mt-2 font-serif text-[17px] italic text-ink">{product.name}</p>
            <p className="mt-1 font-sans text-[10px] leading-relaxed tracking-[0.06em] text-ink/45">
              {product.plate.credit}
            </p>
          </figcaption>
        </figure>
      </div>
    </div>
  )
}
