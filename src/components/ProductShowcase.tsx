import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Check, Share2 } from 'lucide-react'
import type { Artwork } from '../data/artworks'
import type { Product } from '../data/products'
import { collectionById } from '../data/collections'
import { etsyCta } from '../data/brand'
import { ArtworkJewelryComposition } from './ArtworkJewelryComposition'
import { EtsyLink } from './EtsyLink'
import { MuseumCaption } from './MuseumCaption'

interface ProductShowcaseProps {
  product: Product
  artwork: Artwork
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-6 py-3">
      <dt className="label text-ink/45">{label}</dt>
      <dd className="max-w-[62%] text-right font-sans text-[12px] font-light leading-relaxed text-ink/70">
        {value}
      </dd>
    </div>
  )
}

/**
 * The jewellery showcase: composition first, then the honest specification.
 * Nothing about materials, size or price is asserted unless it has been
 * confirmed on the Etsy listing — so unconfirmed fields say exactly that.
 */
export function ProductShowcase({ product, artwork }: ProductShowcaseProps) {
  const collection = collectionById(product.collectionId)
  const [shared, setShared] = useState(false)

  const handleShare = async () => {
    const url = window.location.href
    const shareData = { title: `${product.name} — ADORIMMY`, text: product.subtitle, url }
    try {
      if (navigator.share) {
        await navigator.share(shareData)
        return
      }
      await navigator.clipboard.writeText(url)
      setShared(true)
      window.setTimeout(() => setShared(false), 2400)
    } catch {
      /* the visitor dismissed the share sheet — nothing to report */
    }
  }

  return (
    <section className="mx-auto max-w-[1400px] px-5 pb-16 pt-8 sm:px-8 sm:pb-20 lg:px-14">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 font-sans text-[9px] uppercase tracking-[0.24em] text-ink/40">
        <Link to="/collections" className="transition-colors duration-500 hover:text-gold">
          Collections
        </Link>
        <span aria-hidden="true">/</span>
        <Link to={`/collections/${collection.slug}`} className="transition-colors duration-500 hover:text-gold">
          {collection.title}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-ink/60">{product.name}</span>
      </nav>

      <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
          <ArtworkJewelryComposition
            artwork={artwork}
            product={product}
            priority
            className="mx-auto max-w-[34rem] lg:mx-0 lg:max-w-[40rem]"
          />
          <MuseumCaption
            artwork={artwork}
            label="Associated artwork"
            title={artwork.title}
            note={artwork.note}
            href={artwork.sourceUrl}
            className="mt-6 max-w-lg"
          />
          <p className="mt-4 max-w-lg font-sans text-[9px] uppercase leading-relaxed tracking-[0.18em] text-ink/35">
            Composite — an editorial illustration, not a photograph of the piece worn.
          </p>
        </div>

        <div className="lg:col-span-4 lg:col-start-9">
          <div className="flex items-center gap-3">
            <span className="label-gold">Exhibition {collection.numeral}</span>
            <span className="h-px w-6 bg-gold/50" aria-hidden="true" />
            <span className="label text-ink/40">{product.category}</span>
          </div>

          <h1 className="mt-4 font-serif text-[clamp(2.3rem,5vw,3.4rem)] font-light leading-[0.96] tracking-[-0.02em]">
            {product.name}
          </h1>

          <p className="mt-4 font-serif text-[19px] italic leading-[1.55] text-ink/65">
            {product.subtitle}
          </p>

          <p className="body-copy mt-6">{product.intro}</p>

          <div className="mt-6 h-px w-full bg-ink/12" />

          <p className="body-copy mt-6 text-[14px] text-ink/65">{product.description}</p>

          <ul className="mt-6 flex flex-wrap gap-x-2.5 gap-y-2">
            {product.styleTags.map((tag) => (
              <li
                key={tag}
                className="border border-ink/15 px-2.5 py-1.5 font-sans text-[8px] uppercase tracking-[0.2em] text-ink/55"
              >
                {tag}
              </li>
            ))}
          </ul>

          <dl className="mt-8 divide-y divide-ink/12 border-y border-ink/12">
            <Fact label="Materials" value={product.materials ?? 'Confirmed on the Etsy listing'} />
            <Fact label="Dimensions" value={product.dimensions ?? 'Confirmed on the Etsy listing'} />
            <Fact label="Price" value={product.price ?? 'Shown on Etsy'} />
            <Fact label="Provenance" value="Vintage-inspired contemporary piece — not a historical antique" />
          </dl>

          <div className="mt-8 flex flex-col gap-4">
            <EtsyLink href={product.etsyUrl} variant="solid" className="w-full">
              {etsyCta.collect}
            </EtsyLink>
            <p className="font-sans text-[10px] leading-relaxed tracking-[0.06em] text-ink/45">
              Purchases, payment and shipping are completed securely on Etsy. This page is an
              exhibition record, not a checkout.
            </p>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-ink/12 pt-4">
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-2 font-sans text-[9px] uppercase tracking-[0.24em] text-ink/50 transition-colors duration-500 hover:text-gold"
            >
              {shared ? (
                <Check aria-hidden="true" strokeWidth={1.25} className="h-3 w-3" />
              ) : (
                <Share2 aria-hidden="true" strokeWidth={1.25} className="h-3 w-3" />
              )}
              {shared ? 'Link copied' : 'Share this piece'}
            </button>
            <Link to={`/collections/${collection.slug}`} className="editorial-link text-ink/50">
              The exhibition
              <ArrowUpRight aria-hidden="true" strokeWidth={1.25} className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
