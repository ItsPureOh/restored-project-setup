import { useId, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Minus, Plus } from 'lucide-react'
import { Seo } from '../components/Seo'
import { Reveal } from '../components/Reveal'
import { ArtworkJewelryComposition } from '../components/ArtworkJewelryComposition'
import { ArtworkComparison } from '../components/ArtworkComparison'
import { MuseumCaption } from '../components/MuseumCaption'
import { EtsyLink } from '../components/EtsyLink'
import { FrameImage } from '../components/FrameImage'
import { collectionById } from '../data/collections'
import { artworkById } from '../data/artworks'
import { productBySlug, productsByCollection } from '../data/products'
import { etsyCta } from '../data/brand'

const GOLD = '#C6A46A'

const drawers = [
  {
    name: 'Golden Reverie',
    note: 'Warm gold-tone pieces, kept in the drawer the window reaches first.',
    slug: 'scarabee-dore',
  },
  {
    name: 'Silver Mysteries',
    note: 'Filigree and dark stones, arranged for the hours after the lamps are lit.',
    slug: 'filigree-nocturne',
  },
  {
    name: 'Pearls of the Past',
    note: 'Layered pearl-style strands with a single ornate drop.',
    slug: 'perle-de-la-cour',
  },
  {
    name: 'The Enchanted Garden',
    note: 'Butterflies and florals, pressed flat like the botanical plates beside them.',
    slug: 'papillon-dargent',
  },
  {
    name: 'Treasures in Blue',
    note: 'Cameos and pale reliefs, the coolest corner of the cabinet.',
    slug: 'camee-de-la-reine',
  },
]

export function CabinetPage() {
  const collection = collectionById('cabinet-of-curiosities')
  const pieces = productsByCollection(collection.id)
  const hero = pieces[0]
  const heroArtwork = artworkById(hero?.artworkId ?? 'ruysch-flowers')
  const kalf = artworkById('kalf-silver-jug')
  const ruysch = artworkById('ruysch-flowers')
  const [openDrawer, setOpenDrawer] = useState<number | null>(0)
  const panelBase = useId()

  return (
    <>
      <Seo
        title="The Cabinet of Curiosities"
        description="Jewelry treasure jars, decorative boxes and assortments staged like an antique European collector's cabinet — with classical still-life paintings and honest Etsy listings."
        image={ruysch.image}
        path="/cabinet"
      />

      {/* ——— Cabinet title ——— */}
      <header className="relative overflow-hidden" style={{ backgroundColor: '#221F19', color: '#F1EDE3' }}>
        <div className="pointer-events-none absolute inset-0 paper-grain opacity-[0.2]" aria-hidden="true" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 top-8 bottom-8 border sm:inset-x-8"
          style={{ borderColor: 'rgba(198,164,106,0.22)' }}
        />
        <div className="relative mx-auto max-w-[1400px] px-8 pb-16 pt-16 sm:px-12 sm:pb-20 sm:pt-20 lg:px-20">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <div className="flex items-center gap-4">
                <span className="label" style={{ color: GOLD }}>
                  Exhibition {collection.numeral}
                </span>
                <span className="h-px w-10" style={{ backgroundColor: 'rgba(198,164,106,0.6)' }} aria-hidden="true" />
                <span className="label text-ivory/45">Signature room</span>
              </div>
              <h1 className="mt-6 font-serif text-[clamp(2.4rem,6.4vw,4.6rem)] font-light leading-[0.92] tracking-[-0.025em]">
                The Cabinet
                <br />
                of <span className="italic">Curiosities</span>
              </h1>
              <p className="mt-7 max-w-md font-serif text-[19px] italic leading-[1.55] text-ivory/70">
                {collection.subtitle}
              </p>
              <p className="mt-6 max-w-md font-sans text-[14px] font-light leading-[1.9] text-ivory/60">
                {collection.wallText}
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-6">
                <EtsyLink variant="solid" tone="dark">
                  {etsyCta.find}
                </EtsyLink>
                <Link to="/collections" className="font-sans text-[10px] uppercase tracking-[0.28em] text-ivory/60 transition-colors duration-500 hover:text-ivory">
                  All exhibitions
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
              <ArtworkJewelryComposition
                artwork={heroArtwork}
                product={hero}
                priority
                className="mx-auto max-w-[30rem]"
              />
              <p className="mt-5 font-sans text-[9px] uppercase tracking-[0.2em] text-ivory/35">
                Composite — editorial illustration. The product photograph is unaltered and shown
                further down this page.
              </p>
            </Reveal>
          </div>
        </div>
      </header>

      {/* ——— Drawers ——— */}
      <section style={{ backgroundColor: '#221F19', color: '#F1EDE3' }} className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 paper-grain opacity-[0.18]" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1400px] px-5 pb-20 sm:px-8 lg:px-14">
          <Reveal>
            <div className="flex items-baseline justify-between border-b pb-3" style={{ borderColor: 'rgba(241,237,227,0.2)' }}>
              <span className="label text-ivory/50">Open a drawer</span>
              <span className="label text-ivory/35">{drawers.length} themes</span>
            </div>
          </Reveal>

          <ul>
            {drawers.map((drawer, index) => {
              const product = productBySlug(drawer.slug)
              const isOpen = openDrawer === index
              const panelId = `${panelBase}-${index}`
              if (!product) return null

              return (
                <li key={drawer.name} className="border-b" style={{ borderColor: 'rgba(241,237,227,0.16)' }}>
                  <button
                    type="button"
                    onClick={() => setOpenDrawer(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="group flex w-full items-baseline justify-between gap-6 py-6 text-left transition-opacity duration-500 hover:opacity-80"
                  >
                    <span className="flex items-baseline gap-4 sm:gap-8">
                      <span className="font-sans text-[10px] tracking-[0.24em]" style={{ color: GOLD }}>
                        0{index + 1}
                      </span>
                      <span className="font-serif text-[clamp(1.5rem,3.4vw,2.4rem)] font-light leading-none">
                        {drawer.name}
                      </span>
                    </span>
                    <span className="flex items-center gap-5">
                      <span className="hidden max-w-xs font-serif text-[14px] italic text-ivory/45 lg:block">
                        {drawer.note}
                      </span>
                      <span
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border"
                        style={{ borderColor: 'rgba(198,164,106,0.5)' }}
                        aria-hidden="true"
                      >
                        {isOpen ? (
                          <Minus strokeWidth={1.25} className="h-3.5 w-3.5" style={{ color: GOLD }} />
                        ) : (
                          <Plus strokeWidth={1.25} className="h-3.5 w-3.5" style={{ color: GOLD }} />
                        )}
                      </span>
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        id={panelId}
                        key="panel"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="grid grid-cols-1 gap-8 pb-12 sm:grid-cols-12 sm:gap-10">
                          <div className="sm:col-span-5">
                            <div className="border p-3" style={{ borderColor: 'rgba(241,237,227,0.18)', backgroundColor: 'rgba(241,237,227,0.04)' }}>
                              <FrameImage
                                src={product.plate.src}
                                alt={product.plate.alt}
                                ratio={product.plate.aspect}
                                fit={product.plate.fit}
                              />
                            </div>
                            <p className="mt-3 font-sans text-[9px] uppercase leading-relaxed tracking-[0.18em] text-ivory/35">
                              Product photograph — unaltered · {product.plate.credit}
                            </p>
                          </div>

                          <div className="sm:col-span-6 sm:col-start-7">
                            <p className="font-sans text-[13px] font-light leading-[1.9] text-ivory/60">
                              {drawer.note}
                            </p>
                            <p className="mt-5 font-serif text-[20px] leading-tight">
                              {product.name}
                            </p>
                            <p className="mt-2 font-serif text-[15px] italic leading-relaxed text-ivory/55">
                              {product.subtitle}
                            </p>
                            <p className="mt-5 font-sans text-[13px] font-light leading-[1.9] text-ivory/55">
                              {product.intro}
                            </p>
                            <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
                              <Link
                                to={`/treasures/${product.slug}`}
                                className="inline-flex items-center gap-2 font-sans text-[9px] uppercase tracking-[0.26em] text-ivory transition-colors duration-500 hover:text-gold"
                              >
                                View the piece
                                <ArrowUpRight aria-hidden="true" strokeWidth={1.25} className="h-3 w-3" />
                              </Link>
                              <EtsyLink href={product.etsyUrl} variant="text" tone="dark">
                                View on Etsy
                              </EtsyLink>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </li>
              )
            })}
          </ul>

          <p className="mt-8 max-w-2xl font-sans text-[11px] font-light leading-relaxed text-ivory/40">
            No mystery-box mechanics: each drawer is an editorial grouping, and the pieces it holds
            are described individually on Etsy. Nothing is promised that has not been photographed.
          </p>
        </div>
      </section>

      {/* ——— Still life band ——— */}
      <section className="relative overflow-hidden" style={{ backgroundColor: '#1B1914', color: '#F1EDE3' }}>
        <div className="pointer-events-none absolute inset-0 paper-grain opacity-[0.22]" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1400px] px-5 py-20 sm:px-8 sm:py-24 lg:px-14">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-4">
              <span className="label" style={{ color: GOLD }}>
                The ancestor of this page
              </span>
              <h2 className="mt-5 font-serif text-[clamp(1.9rem,4vw,3rem)] font-light leading-[1]">
                Dutch collectors kept
                <br />
                <span className="italic">whole worlds</span> in wood.
              </h2>
              <p className="mt-6 font-sans text-[13px] font-light leading-[1.9] text-ivory/55">
                Cabinets of curiosity were the first museums: shells, coral, silver and painted light,
                arranged for the pleasure of looking closely. This room borrows their grammar —
                drawers, labels, and one object catching the window.
              </p>
              <div className="mt-8">
                <MuseumCaption
                  artwork={kalf}
                  label="Keystone painting"
                  title={kalf.title}
                  note={kalf.note}
                  href={kalf.sourceUrl}
                  tone="dark"
                />
              </div>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-7 lg:col-start-6">
              <div className="border p-3" style={{ borderColor: 'rgba(198,164,106,0.3)' }}>
                <FrameImage
                  src={kalf.image}
                  alt={`${kalf.title} by ${kalf.artist}, ${kalf.date}. Public domain reproduction.`}
                  ratio="aspect-[9/10]"
                  fit="cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ——— Diptych ——— */}
      <section className="bg-ivory">
        <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-20 lg:px-14">
          <Reveal className="max-w-2xl">
            <span className="label-gold">Still life and object</span>
            <h2 className="mt-4 font-serif text-[clamp(1.8rem,3.8vw,2.8rem)] font-light leading-[1.02]">
              A ring placed where the <span className="italic">painter</span> would have put it.
            </h2>
          </Reveal>
          <div className="mt-12">
            <ArtworkComparison artwork={ruysch} product={hero} />
          </div>
          <div className="mt-14 flex flex-col items-start justify-between gap-6 border border-ink/15 px-6 py-9 sm:flex-row sm:items-center sm:px-9">
            <p className="max-w-md font-serif text-[18px] italic leading-snug text-ink/70">
              The cabinet is closed last. Choose a treasure and collect it on Etsy.
            </p>
            <EtsyLink variant="solid">{etsyCta.collect}</EtsyLink>
          </div>
        </div>
      </section>
    </>
  )
}
