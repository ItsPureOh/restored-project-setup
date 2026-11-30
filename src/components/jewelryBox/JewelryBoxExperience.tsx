import { useRef } from 'react'
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import { Link } from 'react-router-dom'
import { jewelryBoxConfig } from '../../data/jewelryBox'
import { useIsMobile, usePrefersReducedMotion } from '../../lib/useMediaQuery'
import { JewelryBoxScene } from './JewelryBoxScene'
import { ScrollNarrative } from './ScrollNarrative'
import { ArtworkTransition } from './ArtworkTransition'

const { skipLabel, treasures } = jewelryBoxConfig

/**
 * THE JEWELRY BOX EXPERIENCE
 * ----------------------------------------------------------------------------
 * A single scroll-driven timeline (0 → 1) runs the whole sequence: invitation,
 * clasp, lid, discovery, and the painting at the end. Because every layer reads
 * from the same normalized value, scrolling up plays the film backwards — there
 * is no separate "close" animation to fall out of sync.
 *
 * The section is tall and native: nothing hijacks the scroll. A sticky frame
 * holds the composition while the page scrolls behind it, which also means the
 * whole thing is reversible at any speed and never blocks navigation.
 */
export function JewelryBoxExperience() {
  const trackRef = useRef<HTMLDivElement>(null)
  const isMobile = useIsMobile()
  const reduceMotion = usePrefersReducedMotion()
  const settings = isMobile ? jewelryBoxConfig.mobile : jewelryBoxConfig.desktop

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  })

  // A light scrub: smooths fast wheel/trackpad jumps without ever lagging behind
  // the scroll position enough to feel out of control.
  const smoothed = useSpring(scrollYProgress, { stiffness: 130, damping: 28, mass: 0.4 })

  // Reduced-motion visitors get the box already open and holding still.
  const stillProgress = useMotionValue(0.72)
  const progress = reduceMotion ? stillProgress : smoothed

  const barScale = useTransform(progress, [0, 1], [0, 1])
  const barOpacity = useTransform(progress, [0, 0.05, 0.86, 0.94], [0, 1, 1, 0])

  if (reduceMotion) {
    return (
      <section
        aria-labelledby="jewelry-box-title"
        className="relative overflow-hidden border-b border-ink/10 bg-ivory"
      >
        <div className="pointer-events-none absolute inset-0 paper-grain opacity-[0.14]" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-[1440px] gap-10 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-14 lg:py-16">
          <div className="lg:col-span-5">
            <ScrollNarrative progress={progress} staticMode />
            <Link
              to="/collections"
              className="mt-8 inline-flex items-center gap-3 border border-ink bg-ink px-7 py-4 font-sans text-[10px] uppercase tracking-[0.3em] text-ivory transition-colors duration-500 hover:border-burgundy hover:bg-burgundy"
            >
              Explore the Exhibition
            </Link>
          </div>
          <div className="h-[46svh] lg:col-span-6 lg:col-start-7 lg:h-[64vh]">
            <JewelryBoxScene progress={progress} settings={settings} treasures={treasures} />
          </div>
        </div>
      </section>
    )
  }

  return (
    <section
      ref={trackRef}
      aria-labelledby="jewelry-box-title"
      aria-label="The private collection — an opening sequence"
      className="relative bg-ivory"
      style={{ height: `${settings.scrollVh}vh` }}
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-ivory">
        <div className="pointer-events-none absolute inset-0 paper-grain opacity-[0.14]" aria-hidden="true" />

        {/* ——— Composition ——— */}
        <div className="relative z-10 flex h-full flex-col justify-center gap-6 px-5 py-20 sm:px-8 lg:grid lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-14 lg:pb-16 lg:pt-24">
          <div className="order-2 lg:order-1 lg:col-span-5 lg:pr-6">
            <ScrollNarrative progress={progress} />
          </div>

          <div className="order-1 flex h-[46svh] items-center justify-center lg:order-2 lg:col-span-6 lg:col-start-7 lg:h-[68vh]">
            <JewelryBoxScene progress={progress} settings={settings} treasures={treasures} />
          </div>
        </div>

        {/* ——— Phase 5 ——— */}
        <ArtworkTransition progress={progress} />

        {/* ——— Bypass ——— */}
        <a
          href="#exhibition"
          className="group absolute bottom-5 right-5 z-50 inline-flex items-center gap-2 border-b border-ink/20 pb-1 font-sans text-[9px] uppercase tracking-[0.28em] text-ink/45 transition-colors duration-500 hover:border-gold hover:text-gold lg:bottom-7 lg:right-14"
        >
          {skipLabel}
          <span aria-hidden="true" className="transition-transform duration-500 group-hover:translate-y-0.5">
            ↓
          </span>
        </a>

        {/* ——— Sequence progress ——— */}
        <motion.div
          aria-hidden="true"
          className="absolute bottom-7 left-5 z-50 h-px w-20 bg-ink/20 lg:left-14 lg:w-28"
          style={{ opacity: barOpacity }}
        >
          <motion.span
            className="block h-px origin-left bg-gold"
            style={{ scaleX: barScale }}
          />
        </motion.div>
      </div>
    </section>
  )
}
