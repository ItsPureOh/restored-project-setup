import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { Seo } from '../components/Seo'
import { Reveal, GoldRule } from '../components/Reveal'
import { ArtworkJewelryComposition } from '../components/ArtworkJewelryComposition'
import { EtsyLink } from '../components/EtsyLink'
import { collections } from '../data/collections'
import { artworkById } from '../data/artworks'
import { productsByCollection } from '../data/products'
import { etsyCta } from '../data/brand'

export function CollectionsPage() {
  return (
    <>
      <Seo
        title="The Collections"
        description="Four curated exhibitions of art-inspired jewellery: The Rococo Muse, The Enchanted Garden, Midnight Reverie and The Cabinet of Curiosities."
        path="/collections"
      />

      <header className="relative overflow-hidden border-b border-ink/12 bg-ivory">
        <div className="pointer-events-none absolute inset-0 paper-grain opacity-[0.15]" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1400px] px-5 pb-14 pt-14 sm:px-8 sm:pb-16 sm:pt-20 lg:px-14">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7">
              <div className="flex items-center gap-4">
                <span className="label-gold">Exhibitions I — IV</span>
                <span className="h-px w-10 bg-gold/50" aria-hidden="true" />
              </div>
              <h1 className="mt-6 font-serif text-[clamp(2.6rem,7vw,5.4rem)] font-light leading-[0.92] tracking-[-0.025em]">
                The Collections
              </h1>
              <p className="mt-6 max-w-lg font-serif text-[19px] italic leading-[1.6] text-ink/60">
                Four rooms, arranged around a single idea: that ornament is the oldest way we have of
                holding a feeling in our hands.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
              <p className="body-copy">
                Every exhibition is a self-contained wall: paintings, jewellery, and a palette
                borrowed from the period it answers. Pieces can be viewed individually and collected
                on Etsy at any point.
              </p>
              <div className="mt-6">
                <EtsyLink variant="text">{etsyCta.explore}</EtsyLink>
              </div>
            </Reveal>
          </div>
        </div>
      </header>

      {/* Table of contents */}
      <section aria-label="Exhibition index" className="bg-ivory">
        <div className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 sm:py-16 lg:px-14">
          <div className="flex items-baseline justify-between border-b border-ink/15 pb-3">
            <span className="label text-ink/45">Contents</span>
            <span className="label text-ink/30">{collections.length} exhibitions</span>
          </div>

          <ul>
            {collections.map((collection) => {
              const pieces = productsByCollection(collection.id)
              return (
                <li key={collection.id} className="border-b border-ink/12">
                  <Link
                    to={`/collections/${collection.slug}`}
                    className="group grid grid-cols-1 items-baseline gap-3 py-7 transition-colors duration-500 hover:bg-parchment/35 sm:grid-cols-12 sm:gap-6"
                  >
                    <span className="label text-ink/40 sm:col-span-1">{collection.numeral}</span>
                    <span className="sm:col-span-4">
                      <span className="block font-serif text-[clamp(1.5rem,3vw,2.1rem)] font-light leading-tight transition-colors duration-500 group-hover:text-gold">
                        {collection.title}
                      </span>
                      <span className="mt-1 block font-sans text-[10px] uppercase tracking-[0.22em] text-ink/35">
                        {pieces.length} piece{pieces.length === 1 ? '' : 's'} · {collection.era}
                      </span>
                    </span>
                    <span className="font-serif text-[16px] italic leading-snug text-ink/55 sm:col-span-5">
                      {collection.statement}
                    </span>
                    <span className="flex items-center justify-between gap-4 sm:col-span-2 sm:justify-end">
                      <span className="hidden font-sans text-[9px] uppercase tracking-[0.24em] text-ink/40 sm:inline">
                        {collection.numeral === 'IV' ? 'Enter the cabinet' : 'Enter'}
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        strokeWidth={1.25}
                        className="h-4 w-4 text-ink/35 transition-all duration-500 ease-exhibition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold"
                      />
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* Pinboard of covers */}
      <section aria-label="Exhibition covers" className="border-t border-ink/12 bg-parchment/30">
        <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-20 lg:px-14">
          <Reveal>
            <span className="label-gold">Plates</span>
            <h2 className="mt-4 max-w-xl font-serif text-[clamp(1.9rem,4vw,3rem)] font-light leading-[1]">
              The compositions that <span className="italic">open</span> each room.
            </h2>
          </Reveal>
          <GoldRule className="mt-8" />

          <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-12 lg:gap-16">
            {collections.map((collection, index) => {
              const cover = productsByCollection(collection.id)[0]
              if (!cover) return null
              const artwork = artworkById(collection.coverArtworkId)
              return (
                <Reveal
                  key={collection.id}
                  delay={(index % 2) * 0.08}
                  className={index % 2 === 1 ? 'sm:mt-16' : undefined}
                >
                  <Link to={`/collections/${collection.slug}`} className="group block">
                    <ArtworkJewelryComposition
                      artwork={artwork}
                      product={cover}
                      parallax={false}
                      framed={false}
                    />
                    <div className="mt-4 flex items-baseline justify-between border-t border-ink/15 pt-3">
                      <span className="font-serif text-[18px] transition-colors duration-500 group-hover:text-gold">
                        {collection.numeral}. {collection.title}
                      </span>
                      <span className="label text-ink/35">{artwork.artist}</span>
                    </div>
                  </Link>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
