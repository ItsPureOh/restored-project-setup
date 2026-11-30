import { motion, useTransform, type MotionValue } from 'framer-motion'
import { artworkById } from '../../data/artworks'
import { jewelryBoxConfig } from '../../data/jewelryBox'

interface ArtworkTransitionProps {
  progress: MotionValue<number>
}

/**
 * Phase 5. The painting the box contains grows out of the box and fills the
 * frame; a parchment veil then closes the sequence so the page hands off to the
 * exhibition hero as one continuous movement rather than a cut.
 */
export function ArtworkTransition({ progress }: ArtworkTransitionProps) {
  const artwork = artworkById(jewelryBoxConfig.finaleArtworkId)
  const timing = jewelryBoxConfig.timing

  const opacity = useTransform(progress, [timing.artworkIn[0], timing.artworkIn[1]], [0, 1])
  const scale = useTransform(progress, [timing.artworkIn[0], 1], [0.72, 1.06])
  const veil = useTransform(progress, [timing.veilIn[0], timing.veilIn[1]], [0, 1])

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-30 overflow-hidden bg-ivory"
        style={{ opacity }}
      >
        <motion.div className="absolute inset-0" style={{ scale }}>
          <img
            src={artwork.image}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
          {/* varnish + vignette */}
          <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,transparent_38%,rgba(48,42,36,0.42)_100%)]" />
          {/* exhibition hairline */}
          <span className="pointer-events-none absolute inset-4 border border-ivory/25 sm:inset-7" />
          <span className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#241811]/70 to-transparent" />
        </motion.div>
      </motion.div>

      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-40 bg-ivory"
        style={{ opacity: veil }}
      />
    </>
  )
}
