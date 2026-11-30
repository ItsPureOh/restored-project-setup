import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { brand, etsyCta } from '../data/brand'
import { artworkById } from '../data/artworks'
import { products } from '../data/products'
import { ArtworkJewelryComposition } from './ArtworkJewelryComposition'
import { EtsyLink } from './EtsyLink'
import { MuseumCaption } from './MuseumCaption'

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]

const heroProduct = products.find((product) => product.slug === 'perle-de-la-cour') ?? products[0]
const heroArtwork = artworkById(heroProduct.artworkId)

/**
 * The catalogue cover. Asymmetric, mostly negative space, one composition doing
 * all of the work — no e-commerce furniture, no badge, no carousel.
 */
export function EditorialHero() {
  const reduceMotion = useReducedMotion()

  const rise = (delay: number) => ({
    initial: reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1.2, delay, ease: EASE },
  })

  return (
    <section id="exhibition" className="relative scroll-mt-20 overflow-hidden border-b border-ink/10">
      <div className="pointer-events-none absolute inset-0 paper-grain opacity-[0.16]" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1440px] px-5 pb-16 pt-10 sm:px-8 sm:pb-24 sm:pt-14 lg:px-14 lg:pb-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* ——— Editorial column ——— */}
          <div className="lg:col-span-5 lg:pr-6">
            <motion.div {...rise(0.05)} className="flex items-center gap-4">
              <span className="label-gold">№ 01</span>
              <span className="h-px w-10 bg-gold/50" aria-hidden="true" />
              <span className="label">{brand.openingLabel}</span>
            </motion.div>

            <motion.h1
              {...rise(0.15)}
              className="display-xl mt-7 text-[clamp(3.1rem,8.2vw,6.6rem)] text-ink"
            >
              Art You
              <br />
              Can{' '}
              <span className="relative inline-block italic">
                Wear.
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 h-px w-full bg-gradient-to-r from-gold via-gold/60 to-transparent"
                />
              </span>
            </motion.h1>

            <motion.p
              {...rise(0.28)}
              className="mt-7 max-w-[26rem] font-serif text-[19px] font-light leading-[1.7] text-ink/70 sm:text-[21px]"
            >
              {brand.supportingLine}
            </motion.p>

            <motion.div {...rise(0.4)} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <Link
                to="/collections"
                className="group inline-flex items-center justify-center gap-3 border border-ink bg-ink px-7 py-4 font-sans text-[10px] uppercase tracking-[0.3em] text-ivory transition-all duration-500 ease-exhibition hover:border-burgundy hover:bg-burgundy"
              >
                Explore the Exhibition
                <ArrowRight
                  aria-hidden="true"
                  strokeWidth={1.25}
                  className="h-3.5 w-3.5 transition-transform duration-500 ease-exhibition group-hover:translate-x-1"
                />
              </Link>
              <EtsyLink variant="outline" ariaLabel={`${etsyCta.shop} — opens Etsy in a new tab`}>
                {etsyCta.shop}
              </EtsyLink>
            </motion.div>

            <motion.div {...rise(0.55)} className="mt-12 hidden items-end justify-between gap-6 border-t border-ink/15 pt-4 lg:flex">
              <p className="max-w-[15rem] font-serif text-[13px] italic leading-relaxed text-ink/55">
                {brand.exhibitionLine}
              </p>
              <p className="label whitespace-nowrap text-ink/40">Exhibitions I — IV</p>
            </motion.div>
          </div>

          {/* ——— Composition column ——— */}
          <motion.div
            className="relative lg:col-span-6 lg:col-start-7"
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, scale: 1.015 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative mx-auto max-w-[30rem] lg:mr-6 lg:max-w-none">
              <span
                aria-hidden="true"
                className="absolute -left-3 top-0 hidden h-full w-px bg-gold/25 sm:block"
              />
              <ArtworkJewelryComposition
                artwork={heroArtwork}
                product={heroProduct}
                priority
                className="px-2"
              />
              <MuseumCaption
                artwork={heroArtwork}
                label="Plate I"
                title={`${heroProduct.name} — ${heroProduct.category}`}
                note="Composite: an editorial illustration pairing the piece with the painting. The product photograph itself is unaltered and appears under Image on the piece’s page."
                href={heroArtwork.sourceUrl}
                className="mt-5 max-w-md"
              />
            </div>

            <div className="pointer-events-none absolute -right-2 top-1/2 hidden -translate-y-1/2 xl:block">
              <span className="writing-vertical font-sans text-[9px] uppercase tracking-[0.4em] text-ink/35">
                {brand.edition}
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
