import { useRef, type ReactNode } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import type { Artwork } from '../data/artworks'
import type { Product } from '../data/products'
import { FrameImage } from './FrameImage'
import { cn } from '../lib/utils'
import { useIsMobile, usePrefersReducedMotion } from '../lib/useMediaQuery'

export type CompositionMode = 'composite' | 'painting' | 'product'

interface ArtworkJewelryCompositionProps {
  artwork: Artwork
  product: Product
  mode?: CompositionMode
  /** Disable the slow layered drift (used in dense grids). */
  parallax?: boolean
  priority?: boolean
  className?: string
  /** Draw the museum mat + frame around the painting. */
  framed?: boolean
  /** Rendered above the plate stack (labels, hotspots). */
  children?: ReactNode
}

/**
 * The core artistic device of the exhibition: a classical painting, and a real
 * product photograph placed across its frame as though the piece had escaped
 * from the canvas into the room.
 *
 * Nothing here fakes a fitted jewellery render. The product is always shown as
 * its own unaltered photograph in a shallow frame, overlapping the painting —
 * an editorial illustration, labelled as such wherever it is presented.
 * Positions come from curated per-product settings (desktop + mobile), never
 * from automatic placement.
 */
export function ArtworkJewelryComposition({
  artwork,
  product,
  mode = 'composite',
  parallax = true,
  priority = false,
  className,
  framed = true,
  children,
}: ArtworkJewelryCompositionProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const isMobile = useIsMobile()
  const reduceMotion = usePrefersReducedMotion()
  const settings = isMobile ? product.composition.mobile : product.composition

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const enabled = parallax && !reduceMotion
  const artY = useTransform(scrollYProgress, [0, 1], enabled ? [14, -14] : [0, 0])
  const overlayY = useTransform(scrollYProgress, [0, 1], enabled ? [-26, 26] : [0, 0])

  const paintingAlt = `Editorial composition: ${product.name} layered across ${artwork.title} by ${artwork.artist}, ${artwork.date}.`
  const isCircle = product.composition.shape === 'circle'

  return (
    <div ref={containerRef} className={cn('relative', className)}>
      {mode === 'product' ? (
        <motion.figure
          key="product-plate"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="border border-ink/12 bg-[#F8F5EE] p-3 shadow-plate sm:p-5">
            <FrameImage
              src={product.plate.src}
              alt={product.plate.alt}
              ratio={product.plate.aspect}
              fit={product.plate.fit}
              priority={priority}
            />
          </div>
          <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-2 border-t border-ink/15 pt-2">
            <span className="label text-ink/55">Product photograph — unaltered</span>
            <span className="font-sans text-[10px] tracking-[0.16em] text-ink/40">
              {product.name}
            </span>
          </figcaption>
        </motion.figure>
      ) : (
        <motion.div
          key="painting-plate"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          {/* The painting */}
          <div
            className={cn(
              'relative bg-[#F8F5EE]',
              framed && 'border border-ink/10 p-2.5 shadow-frame sm:p-4',
            )}
          >
            <motion.div style={{ y: artY }} className="relative overflow-hidden">
              <FrameImage
                src={artwork.image}
                alt={paintingAlt}
                ratio={artwork.aspect}
                fit="cover"
                priority={priority}
                fallbackLabel={artwork.title}
              />
              {/* aged varnish + inner shadow, kept very light */}
              <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,transparent_45%,rgba(48,42,36,0.22)_100%)]" />
            </motion.div>
            {framed ? (
              <span className="pointer-events-none absolute inset-2.5 border border-white/25 sm:inset-4" />
            ) : null}
          </div>

          {/* The escaped jewel */}
          {mode === 'composite' ? (
            <motion.figure
              className="absolute z-20"
              style={{
                left: `${settings.x}%`,
                top: `${settings.y}%`,
                width: `${settings.w}%`,
                transform: 'translate(-50%, -50%)',
              }}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            >
              <motion.div style={{ y: overlayY, rotate: settings.rotate }}>
                <div
                  className={cn(
                    'border border-ink/15 bg-ivory shadow-plate',
                    isCircle ? 'rounded-full p-1.5' : 'p-1.5 sm:p-2',
                  )}
                >
                  <FrameImage
                    src={product.plate.src}
                    alt={product.plate.alt}
                    ratio={isCircle ? 'aspect-square' : product.plate.aspect}
                    fit={isCircle ? 'cover' : product.plate.fit}
                    imgClassName={isCircle ? 'rounded-full' : undefined}
                    className={isCircle ? 'rounded-full' : undefined}
                  />
                </div>
                <figcaption className="mt-2 hidden sm:block">
                  <span className="label text-ink/50">{product.name}</span>
                </figcaption>
              </motion.div>
            </motion.figure>
          ) : null}
        </motion.div>
      )}

      {children}
    </div>
  )
}
