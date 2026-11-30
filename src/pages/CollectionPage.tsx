import { Link, useParams } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { Seo } from '../components/Seo'
import { Reveal, GoldRule } from '../components/Reveal'
import { ArtworkJewelryComposition } from '../components/ArtworkJewelryComposition'
import { ArtworkComparison } from '../components/ArtworkComparison'
import { MuseumCaption } from '../components/MuseumCaption'
import { EtsyLink } from '../components/EtsyLink'
import { CollectionNavigation } from '../components/CollectionNavigation'
import { NotFoundPage } from './NotFoundPage'
import { collectionBySlug } from '../data/collections'
import { artworkById } from '../data/artworks'
import { productsByCollection } from '../data/products'
import { etsyCta } from '../data/brand'

export function CollectionPage() {
  const { slug } = useParams<{ slug: string }>()
  const collection = slug ? collectionBySlug(slug) : undefined

  if (!collection) return <NotFoundPage />

  const pieces = productsByCollection(collection.id)
  const artworks = collection.artworkIds.map(artworkById)
  const hero = pieces[0]
  const secondary = pieces[1]
  const compare = pieces.find((piece) => piece.plate.fit === 'contain') ?? pieces[0]
  const palette = collection.palette
  const dark = collection.tone === 'dark'

  return (
    <>
      <Seo
        title={collection.title}
        description={`${collection.subtitle}. ${collection.statement} Art-inspired jewellery presented with classical paintings.`}
        image={artworkById(collection.coverArtworkId).image}
        path={`/collections/${collection.slug}`}
      />

      {/* ——— Room title ——— */}
      <header
        className="relative overflow-hidden"
        style={{ backgroundColor: palette.surface, color: palette.text }}
      >
        <div className="pointer-events-none absolute inset-0 paper-grain opacity-[0.16]" aria-hidden="true" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-4 -top-10 select-none font-display text-[13rem] leading-none sm:text-[20rem]"
          style={{ color: palette.text, opacity: dark ? 0.06 : 0.05 }}
        >
          {collection.numeral}
        </div>

        <div className="relative mx-auto max-w-[1400px] px-5 pb-14 pt-12 sm:px-8 sm:pb-16 sm:pt-16 lg:px-14">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 font-sans text-[9px] uppercase tracking-[0.24em]" style={{ color: palette.muted }}>
            <Link to="/collections" className="transition-colors duration-500 hover:opacity-70">
              Collections
            </Link>
            <span aria-hidden="true">/</span>
            <span style={{ color: palette.text }}>{collection.title}</span>
          </nav>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7">
              <div className="flex items-center gap-4">
                <span className="label-gold" style={{ color: palette.accent }}>
                  Exhibition {collection.numeral}
                </span>
                <span className="h-px w-10" style={{ backgroundColor: palette.accent, opacity: 0.5 }} aria-hidden="true" />
                <span className="label" style={{ color: palette.muted }}>
                  {collection.era}
                </span>
              </div>
              <h1 className="mt-6 font-serif text-[clamp(2.5rem,7vw,5.2rem)] font-light leading-[0.9] tracking-[-0.03em]">
                {collection.title}
              </h1>
              <p className="mt-6 max-w-lg font-serif text-[20px] italic leading-[1.5]" style={{ color: palette.muted }}>
                {collection.subtitle}
              </p>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
              <p className="font-sans text-[14px] font-light leading-[1.9]" style={{ color: palette.muted }}>
                {collection.wallText}
              </p>
              <ul className="mt-6 flex flex-wrap gap-x-2.5 gap-y-2">
                {collection.mood.map((mood) => (
                  <li
                    key={mood}
                    className="border px-2.5 py-1.5 font-sans text-[8px] uppercase tracking-[0.2em]"
                    style={{ borderColor: palette.line, color: palette.muted }}
                  >
                    {mood}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </header>

      {/* ——— Opening spread ——— */}
      {hero ? (
        <section className="bg-ivory">
          <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-20 lg:px-14">
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
              <Reveal className="lg:col-span-7">
                <ArtworkJewelryComposition
                  artwork={artworkById(hero.artworkId)}
                  product={hero}
                  priority
                  className="mx-auto max-w-[34rem] lg:mx-0 lg:max-w-[38rem]"
                />
                <p className="mt-5 max-w-md font-serif text-[15px] italic leading-relaxed text-ink/55">
                  Opening plate — {hero.name} with {artworkById(hero.artworkId).title}. Composite:
                  an editorial illustration, not a photograph of the piece worn.
                </p>
              </Reveal>

              <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
                {secondary ? (
                  <ArtworkJewelryComposition
                    artwork={artworkById(secondary.artworkId)}
                    product={secondary}
                    framed={false}
                    parallax={false}
                  />
                ) : null}
                <div className="mt-8 border-t border-ink/15 pt-6">
                  <p className="label text-ink/45">In this room</p>
                  <ul className="mt-4 divide-y divide-ink/12 border-y border-ink/12">
                    {pieces.map((piece) => (
                      <li key={piece.id}>
                        <Link
                          to={`/treasures/${piece.slug}`}
                          className="group flex items-baseline justify-between gap-4 py-3"
                        >
                          <span className="font-serif text-[16px] transition-colors duration-500 group-hover:text-gold">
                            {piece.name}
                          </span>
                          <span className="label text-ink/35">{piece.category}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6">
                    <EtsyLink variant="text">{etsyCta.discover}</EtsyLink>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      ) : null}

      {/* ——— The pieces ——— */}
      <section className="border-t border-ink/12 bg-parchment/25">
        <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-20 lg:px-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Reveal>
              <span className="label-gold">The pieces</span>
              <h2 className="mt-4 font-serif text-[clamp(1.9rem,4.2vw,3rem)] font-light leading-[1]">
                Everything in this <span className="italic">room</span>.
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="label text-ink/35">
                {pieces.length} piece{pieces.length === 1 ? '' : 's'}
              </p>
            </Reveal>
          </div>
          <GoldRule className="mt-8" />

          <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {pieces.map((piece, index) => (
              <Reveal key={piece.id} delay={(index % 3) * 0.06}>
                <Link to={`/treasures/${piece.slug}`} className="group block">
                  <ArtworkJewelryComposition
                    artwork={artworkById(piece.artworkId)}
                    product={piece}
                    framed={false}
                    parallax={false}
                  />
                  <div className="mt-4 flex items-baseline justify-between border-t border-ink/15 pt-3">
                    <span className="font-serif text-[17px] leading-tight transition-colors duration-500 group-hover:text-gold">
                      {piece.name}
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      strokeWidth={1.25}
                      className="h-3.5 w-3.5 shrink-0 text-ink/30 transition-all duration-500 ease-exhibition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold"
                    />
                  </div>
                  <p className="mt-1 font-sans text-[10px] uppercase tracking-[0.2em] text-ink/35">
                    {piece.category}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ——— Diptych ——— */}
      {compare ? (
        <section className="bg-ivory">
          <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-20 lg:px-14">
            <Reveal className="max-w-2xl">
              <span className="label-gold">Painting and piece</span>
              <h2 className="mt-4 font-serif text-[clamp(1.8rem,3.8vw,2.8rem)] font-light leading-[1.02]">
                Shown separately, so the <span className="italic">jewellery stays honest.</span>
              </h2>
              <p className="body-copy mt-5">
                A side-by-side reading of the painting that inspired the staging and the unaltered
                photograph of the piece itself.
              </p>
            </Reveal>
            <div className="mt-12">
              <ArtworkComparison artwork={artworkById(compare.artworkId)} product={compare} />
            </div>
          </div>
        </section>
      ) : null}

      {/* ——— Paintings in the room ——— */}
      <section className="border-t border-ink/12 bg-parchment/25">
        <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-20 lg:px-14">
          <Reveal>
            <span className="label-gold">The paintings</span>
            <h2 className="mt-4 font-serif text-[clamp(1.8rem,3.8vw,2.8rem)] font-light leading-[1.02]">
              Borrowed light from <span className="italic">another century.</span>
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3">
            {artworks.map((artwork, index) => (
              <Reveal key={artwork.id} delay={(index % 3) * 0.06}>
                <MuseumCaption
                  artwork={artwork}
                  label={`Plate ${String(index + 1).padStart(2, '0')}`}
                  title={artwork.title}
                  note={artwork.note}
                  href={artwork.sourceUrl}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CollectionNavigation currentSlug={collection.slug} />
    </>
  )
}
