import { motion, useTransform, type MotionValue } from 'framer-motion'
import { productBySlug } from '../../data/products'
import { jewelryBoxConfig, type TreasurePlacement } from '../../data/jewelryBox'
import { FrameImage } from '../FrameImage'

interface JewelryRevealProps {
  progress: MotionValue<number>
  placement: TreasurePlacement
  index: number
}

const { palette, timing } = jewelryBoxConfig

/**
 * A single treasure resting in the velvet and then lifting out of it.
 * Two overlapping windows on the same timeline: the object becomes visible as
 * the lid clears (jewelIn), then rises into an editorial position (jewelRise).
 * Everything is transform/opacity only — no layout work on scroll.
 */
export function JewelryReveal({ progress, placement, index }: JewelryRevealProps) {
  const product = productBySlug(placement.slug)
  const stagger = index * 0.03

  const appear = useTransform(
    progress,
    [timing.jewelIn[0] + stagger, timing.jewelIn[1] + stagger],
    [0, 1],
  )
  const rise = useTransform(
    progress,
    [timing.jewelRise[0] + stagger, timing.jewelRise[1] + stagger],
    [12, -(38 + index * 16)],
  )
  const settle = useTransform(
    progress,
    [timing.jewelRise[0] + stagger, timing.jewelRise[1] + stagger],
    [0.9, 1.04],
  )
  const glow = useTransform(progress, [0.5, 0.72], [0.2, 0.55])

  if (!product) return null

  return (
    <motion.figure
      className="absolute"
      style={{
        left: `${placement.x}%`,
        top: `${placement.y}%`,
        width: `${placement.w}%`,
        x: '-50%',
        y: rise,
        scale: settle,
        rotate: placement.rotate,
        opacity: appear,
        willChange: 'transform, opacity',
      }}
    >
      <motion.div
        className="relative"
        style={{
          boxShadow: '0 18px 30px -18px rgba(10,3,6,0.85), 0 2px 6px -2px rgba(10,3,6,0.6)',
        }}
      >
        <FrameImage
          src={product.plate.src}
          alt={product.plate.alt}
          ratio={product.plate.aspect}
          fit="contain"
          className="border border-ink/30"
          imgClassName="bg-ivory"
        />
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            opacity: glow,
            background: `radial-gradient(70% 60% at 50% 20%, rgba(255,240,214,0.22), transparent 70%)`,
            boxShadow: `inset 0 0 0 1px ${palette.goldMid}40`,
          }}
        />
      </motion.div>
    </motion.figure>
  )
}
