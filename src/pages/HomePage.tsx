import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Seo } from '../components/Seo'
import { JewelryBoxExperience } from '../components/jewelryBox/JewelryBoxExperience'
import { EditorialHero } from '../components/EditorialHero'
import { ExhibitionSection } from '../components/ExhibitionSection'
import { ArtworkJewelryComposition } from '../components/ArtworkJewelryComposition'
import { EtsyLink } from '../components/EtsyLink'
import { Reveal, GoldRule } from '../components/Reveal'
import { brand, etsyCta, social } from '../data/brand'
import { collections } from '../data/collections'
import { artworkById } from '../data/artworks'
import { products, productsByCollection } from '../data/products'

const galleryPreview = products.filter((product) =>
  ['perle-de-la-cour', 'papillon-dargent', 'nocturne-sardonyx'].includes(product.slug),
)

const cabinetDrawers = [
  'Golden Reverie',
  'Silver Mysteries',
  'Pearls of the Past',
  'The Enchanted Garden',
  'Treasures in Blue',
]

export function HomePage() {
  const cabinet = collections.find((collection) => collection.id === 'cabinet-of-curiosities')
  const cabinetPieces = cabinet ? productsByCollection(cabinet.id) : []
  const cabinetCover = cabinetPieces[0] ?? products[0]
  const cabinetArtwork = artworkById(cabinetCover.artworkId)

  return (
    <>
      <Seo
        title="Art You Can Wear"
        description="ADORIMMY is an online exhibition of wearable art: vintage-inspired jewellery staged against classical European painting. Cameo necklaces, pearl-style chokers, butterfly necklaces and treasure jars — collect each piece on Etsy."
        path="/"
      />

      <JewelryBoxExperience />

      <EditorialHero />

      {/* ——— Signature strip ——— */}
      <section aria-label="Brand statements" className="border-b border-ink/10 bg-ivory">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-center gap-x-8 gap-y-3 px-5 py-6 sm:gap-x-12 sm:px-8 lg:px-14">
          {[brand.signature, 'Treasures from Another Time', brand.statement].map((line, index) => (
            <div key={line} className="flex items-center gap-8 sm:gap-12">
              {index > 0 ? (
                <span aria-hidden="true" className="hidden h-1 w-1 rotate-45 bg-gold/60 sm:block" />
              ) : null}
              <span className="font-serif text-[13px] italic tracking-[0.02em] text-ink/55 sm:text-[15px]">
                {line}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ——— Exhibition index ——— */}
      <section className="relative bg-ivory">
        <div className="mx-auto max-w-[1400px] px-5 pb-4 pt-16 sm:px-8 sm:pt-24 lg:px-14 lg:pt-28">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <div className="flex items-center gap-4">
                <span className="label-gold">A Curated Exhibition</span>
                <span className="h-px w-10 bg-gold/50" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-serif text-[clamp(2.4rem,5.6vw,4.6rem)] font-light leading-[0.94] tracking-[-0.02em]">
                Four rooms,
                <br />
                <span className="italic">one obsession.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.12} className="lg:col-span-4 lg:col-start-9">
              <p className="body-copy">
                Each exhibition is arranged like a room in a small European museum: its own palette,
                its own paintings, its own pace. Walk them in order, or begin wherever a colour
                catches your eye.
              </p>
              <Link
                to="/collections"
                className="group mt-6 inline-flex items-center gap-3 font-sans text-[10px] uppercase tracking-[0.3em] text-ink"
              >
                All four exhibitions
                <ArrowRight
                  aria-hidden="true"
                  strokeWidth={1.25}
                  className="h-3.5 w-3.5 text-gold transition-transform duration-500 ease-exhibition group-hover:translate-x-1"
                />
              </Link>
            </Reveal>
          </div>
        </div>

        {/* Exhibitions I–III are walked here; the Cabinet gets its own immersive
            teaser below so the signature room stays the climax of the page. */}
        {collections
          .filter((collection) => collection.id !== 'cabinet-of-curiosities')
          .map((collection, index) => (
            <ExhibitionSection key={collection.id} collection={collection} index={index} />
          ))}
      </section>

      {/* ——— Typographic interlude ——— */}
      <section className="relative overflow-hidden border-y border-ink/12 bg-parchment/40">
        <div className="pointer-events-none absolute inset-0 paper-grain opacity-[0.2]" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1200px] px-6 py-20 text-center sm:py-24">
          <Reveal>
            <span className="label text-ink/40">Exhibition note</span>
            <p className="mt-6 font-serif text-[clamp(1.75rem,4.6vw,3.5rem)] font-light italic leading-[1.16] text-ink">
              “A jewel is a painting you can
              <br className="hidden sm:block" /> carry out of the museum.”
            </p>
            <p className="mt-7 font-sans text-[9px] uppercase tracking-[0.34em] text-ink/40">
              {brand.name} — {brand.edition}
            </p>
          </Reveal>
        </div>
      </section>

      {/* ——— Gallery preview ——— */}
      <section className="bg-ivory py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-14">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Reveal>
              <span className="label-gold">The Gallery</span>
              <h2 className="mt-4 max-w-lg font-serif text-[clamp(2rem,4.4vw,3.4rem)] font-light leading-[0.98]">
                Paintings that have <span className="italic">lost something</span> to the room.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <Link to="/gallery" className="editorial-link">
                Enter the gallery
                <ArrowUpRight aria-hidden="true" strokeWidth={1.25} className="h-3.5 w-3.5 text-gold" />
              </Link>
            </Reveal>
          </div>

          <GoldRule className="mt-10" />

          <div className="mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 no-scrollbar sm:gap-8">
            {galleryPreview.map((product, index) => {
              const artwork = artworkById(product.artworkId)
              return (
                <Reveal
                  key={product.id}
                  delay={index * 0.08}
                  className="w-[78%] shrink-0 snap-start sm:w-[46%] lg:w-[31%]"
                >
                  <Link to={`/treasures/${product.slug}`} className="group block">
                    <ArtworkJewelryComposition
                      artwork={artwork}
                      product={product}
                      parallax={false}
                      framed={false}
                    />
                    <div className="mt-4 flex items-baseline justify-between border-t border-ink/15 pt-3">
                      <span className="font-serif text-[17px] transition-colors duration-500 group-hover:text-gold">
                        {product.name}
                      </span>
                      <span className="label text-ink/40">{artwork.artist.split(' ').slice(-1)}</span>
                    </div>
                    <p className="mt-1 font-sans text-[10px] uppercase tracking-[0.2em] text-ink/35">
                      {artwork.title}, {artwork.date}
                    </p>
                  </Link>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* ——— Cabinet teaser ——— */}
      {cabinet ? (
        <section className="relative overflow-hidden bg-[#221F19] text-ivory">
          <div className="pointer-events-none absolute inset-0 paper-grain opacity-[0.18]" aria-hidden="true" />
          <div className="relative mx-auto max-w-[1400px] px-5 py-20 sm:px-8 sm:py-24 lg:px-14 lg:py-28">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
              <Reveal className="lg:col-span-5">
                <div className="flex items-center gap-4">
                  <span className="label" style={{ color: '#C6A46A' }}>
                    Exhibition IV — the signature room
                  </span>
                  <span className="h-px w-8 bg-[#C6A46A]/60" aria-hidden="true" />
                </div>
                <h2 className="mt-5 font-serif text-[clamp(2.1rem,4.6vw,3.5rem)] font-light leading-[0.98]">
                  The Cabinet of
                  <br />
                  <span className="italic">Curiosities</span>
                </h2>
                <p className="mt-6 max-w-md font-sans text-[14px] font-light leading-[1.9] text-ivory/65">
                  Treasure jars, decorative boxes and assortments, set the way a seventeenth-century
                  collector set shells and silver. Open a drawer and the little things begin to glow.
                </p>
                <ul className="mt-8 max-w-sm divide-y divide-ivory/15 border-y border-ivory/15">
                  {cabinetDrawers.map((drawer, index) => (
                    <li key={drawer} className="flex items-baseline justify-between gap-4 py-3">
                      <span className="font-serif text-[16px] italic text-ivory/85">{drawer}</span>
                      <span className="label text-ivory/35">0{index + 1}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-9 flex flex-wrap items-center gap-6">
                  <Link
                    to="/cabinet"
                    className="group inline-flex items-center gap-3 border border-ivory/35 px-6 py-3.5 font-sans text-[10px] uppercase tracking-[0.3em] text-ivory transition-colors duration-500 hover:border-ivory hover:bg-ivory/10"
                  >
                    Enter the cabinet
                    <ArrowRight
                      aria-hidden="true"
                      strokeWidth={1.25}
                      className="h-3.5 w-3.5 transition-transform duration-500 ease-exhibition group-hover:translate-x-1"
                    />
                  </Link>
                  <EtsyLink variant="text" tone="dark">
                    Find a treasure
                  </EtsyLink>
                </div>
              </Reveal>

              <Reveal delay={0.12} className="lg:col-span-6 lg:col-start-7">
                <ArtworkJewelryComposition
                  artwork={cabinetArtwork}
                  product={cabinetCover}
                  framed
                  className="mx-auto max-w-[28rem] lg:max-w-[32rem]"
                />
              </Reveal>
            </div>
          </div>
        </section>
      ) : null}

      {/* ——— Etsy invitation ——— */}
      <section className="bg-ivory py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 gap-10 border border-ink/15 px-6 py-12 sm:px-10 sm:py-14 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-7">
              <span className="label-gold">Visit the shop</span>
              <h2 className="mt-4 font-serif text-[clamp(2rem,4.2vw,3.2rem)] font-light leading-[1]">
                The exhibition has a <span className="italic">last room.</span>
              </h2>
              <p className="body-copy mt-5 max-w-xl">
                Every piece shown here can be collected from our Etsy storefront, where listings
                carry the confirmed materials, measurements and shipping details. Nothing is sold on
                this site.
              </p>
            </div>
            <div className="flex flex-col items-start gap-5 lg:col-span-4 lg:col-start-9 lg:items-end">
              <EtsyLink variant="solid" className="w-full lg:w-auto">
                {etsyCta.shop}
              </EtsyLink>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                <a
                  href={social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="label text-ink/45 transition-colors duration-500 hover:text-gold"
                >
                  Instagram
                </a>
                <a
                  href={social.pinterest}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="label text-ink/45 transition-colors duration-500 hover:text-gold"
                >
                  Pinterest
                </a>
                <Link to="/story" className="label text-ink/45 transition-colors duration-500 hover:text-gold">
                  Our Story
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
