import { Link, useParams } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { Seo } from '../components/Seo'
import { ProductShowcase } from '../components/ProductShowcase'
import { ArtworkComparison } from '../components/ArtworkComparison'
import { ArtworkJewelryComposition } from '../components/ArtworkJewelryComposition'
import { EtsyLink } from '../components/EtsyLink'
import { Reveal, GoldRule } from '../components/Reveal'
import { FrameImage } from '../components/FrameImage'
import { CollectionNavigation } from '../components/CollectionNavigation'
import { NotFoundPage } from './NotFoundPage'
import { productBySlug, relatedProducts } from '../data/products'
import { artworkById } from '../data/artworks'
import { collectionById } from '../data/collections'
import { etsyCta } from '../data/brand'

export function TreasurePage() {
  const { slug } = useParams<{ slug: string }>()
  const product = slug ? productBySlug(slug) : undefined

  if (!product) return <NotFoundPage />

  const artwork = artworkById(product.artworkId)
  const collection = collectionById(product.collectionId)
  const related = relatedProducts(product, 3)

  return (
    <>
      <Seo
        title={product.name}
        description={`${product.subtitle}. ${product.category} from ${collection.title} — an art-inspired piece in the ADORIMMY exhibition. Collect it on Etsy.`}
        image={product.plate.src}
        path={`/treasures/${product.slug}`}
      />

      <ProductShowcase product={product} artwork={artwork} />

      {/* ——— The unaltered photograph ——— */}
      <section className="border-t border-ink/12 bg-parchment/25">
        <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-20 lg:px-14">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-5">
              <span className="label-gold">The original photograph</span>
              <h2 className="mt-4 font-serif text-[clamp(1.9rem,4vw,2.9rem)] font-light leading-[1]">
                Nothing retouched,
                <br />
                <span className="italic">nothing invented.</span>
              </h2>
              <p className="body-copy mt-5 max-w-md">
                The plates in this exhibition are separate from the product photography. What you
                see below is the object as photographed — setting, proportion and surface left
                exactly as recorded.
              </p>
              <dl className="mt-8 max-w-md divide-y divide-ink/12 border-y border-ink/12">
                <div className="flex items-baseline justify-between gap-6 py-3">
                  <dt className="label text-ink/45">Plate credit</dt>
                  <dd className="max-w-[62%] text-right font-sans text-[11px] leading-relaxed text-ink/60">
                    {product.plate.credit}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-6 py-3">
                  <dt className="label text-ink/45">Institution</dt>
                  <dd className="text-right">
                    <a
                      href={product.plate.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-sans text-[11px] uppercase tracking-[0.16em] text-ink/60 underline decoration-1 underline-offset-4 hover:text-gold"
                    >
                      Source record
                      <ArrowUpRight aria-hidden="true" strokeWidth={1.25} className="h-3 w-3" />
                    </a>
                  </dd>
                </div>
              </dl>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
              <div className="border border-ink/10 bg-[#F8F5EE] p-3 shadow-plate sm:p-5">
                <FrameImage
                  src={product.plate.src}
                  alt={product.plate.alt}
                  ratio={product.plate.aspect}
                  fit={product.plate.fit}
                />
              </div>
              <div className="mt-4 flex flex-wrap items-baseline justify-between gap-3 border-t border-ink/15 pt-3">
                <span className="label text-ink/50">Product photograph — unaltered</span>
                <span className="font-serif text-[15px] italic text-ink/60">{product.name}</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ——— Diptych ——— */}
      <section className="bg-ivory">
        <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-20 lg:px-14">
          <Reveal className="max-w-2xl">
            <span className="label-gold">Painting and piece</span>
            <h2 className="mt-4 font-serif text-[clamp(1.8rem,3.8vw,2.8rem)] font-light leading-[1.02]">
              Two centuries, one <span className="italic">gesture.</span>
            </h2>
          </Reveal>
          <div className="mt-12">
            <ArtworkComparison artwork={artwork} product={product} />
          </div>
        </div>
      </section>

      {/* ——— Related ——— */}
      <section className="border-t border-ink/12 bg-parchment/25">
        <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-20 lg:px-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Reveal>
              <span className="label-gold">Continue</span>
              <h2 className="mt-4 font-serif text-[clamp(1.8rem,3.8vw,2.6rem)] font-light leading-[1.02]">
                Pieces that keep <span className="italic">company.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <Link to={`/collections/${collection.slug}`} className="editorial-link">
                All of {collection.title}
                <ArrowUpRight aria-hidden="true" strokeWidth={1.25} className="h-3 w-3 text-gold" />
              </Link>
            </Reveal>
          </div>
          <GoldRule className="mt-8" />

          <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-3">
            {related.map((piece, index) => (
              <Reveal key={piece.id} delay={index * 0.06}>
                <Link to={`/treasures/${piece.slug}`} className="group block">
                  <ArtworkJewelryComposition
                    artwork={artworkById(piece.artworkId)}
                    product={piece}
                    framed={false}
                    parallax={false}
                  />
                  <div className="mt-4 flex items-baseline justify-between border-t border-ink/15 pt-3">
                    <span className="font-serif text-[16px] transition-colors duration-500 group-hover:text-gold">
                      {piece.name}
                    </span>
                    <span className="label text-ink/35">{piece.category}</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-6 border border-ink/15 px-6 py-9 sm:flex-row sm:items-center sm:px-9">
            <p className="max-w-md font-serif text-[18px] italic leading-snug text-ink/70">
              Purchases are completed on Etsy, where the full listing lives.
            </p>
            <EtsyLink href={product.etsyUrl} variant="solid">
              {etsyCta.find}
            </EtsyLink>
          </div>
        </div>
      </section>

      <CollectionNavigation currentSlug={collection.slug} />
    </>
  )
}
