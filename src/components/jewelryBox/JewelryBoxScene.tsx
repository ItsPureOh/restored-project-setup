import { motion, useTransform, type MotionValue } from 'framer-motion'
import {
  jewelryBoxConfig,
  type BoxSettings,
  type TreasurePlacement,
} from '../../data/jewelryBox'
import { JewelryBoxInterior } from './JewelryBoxInterior'
import { JewelryBoxLid } from './JewelryBoxLid'
import { JewelryReveal } from './JewelryReveal'

interface JewelryBoxSceneProps {
  progress: MotionValue<number>
  settings: BoxSettings
  treasures: readonly TreasurePlacement[]
}

const { assets, timing } = jewelryBoxConfig

/**
 * The object itself: a walnut carcass with a velvet cavity, brass hinges, a
 * two-faced lid on a real hinge axis, a cast contact shadow, and the treasures
 * resting inside. One scroll value drives all of it, so the sequence reverses
 * cleanly and stays frame-accurate however fast the visitor scrolls.
 */
export function JewelryBoxScene({ progress, settings, treasures }: JewelryBoxSceneProps) {
  const { geometry } = settings

  const scale = useTransform(
    progress,
    [0, 0.56, 0.86, 1],
    [settings.sceneScale[0], settings.sceneScale[1], settings.sceneScale[2], settings.sceneScale[2]],
  )
  const y = useTransform(progress, [0, 0.5, 1], [10, 0, -22])
  const opacity = useTransform(progress, [0, timing.sceneOut[0], timing.sceneOut[1]], [1, 1, 0])

  // The lid: weights it so it starts slow, then swings and settles.
  const lidAngle = useTransform(
    progress,
    [...settings.lidKeyframes],
    [...settings.lidAngles],
  )

  const claspGlint = useTransform(progress, [timing.clasp[0], timing.clasp[1], timing.clasp[2]], [0, 1, 0])
  const claspShift = useTransform(progress, [0.14, 0.26], [0, 1])

  const light = useTransform(
    progress,
    [timing.interiorLight[0], timing.interiorLight[1], timing.interiorLight[2]],
    [0, 0.55, 1],
  )

  const shadowOpacity = useTransform(progress, [0, 0.32, 0.6], [0.62, 0.5, 0.72])
  const shadowScale = useTransform(progress, [0, 0.56], [1, 1.12])

  const cavityWidth = geometry.width - geometry.cavityInset * 2
  const cavityHeight = geometry.depth - geometry.cavityInset * 2

  return (
    <div className="relative flex h-full w-full items-center justify-center">
      {/* Studio fall-off: the pool of light the object sits in, so it reads as a
          photographed artefact rather than a rectangle on a page. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[-14%]"
        style={{
          background:
            'radial-gradient(46% 40% at 50% 54%, rgba(255,252,243,0.95) 0%, rgba(255,252,243,0.34) 46%, rgba(255,252,243,0) 74%)',
        }}
      />

      <motion.div
        className="relative"
        style={{ scale, y, opacity, transformOrigin: 'center 62%' }}
      >
        {/* Contact shadow on the parchment */}
        <motion.div
          aria-hidden="true"
          className="absolute left-1/2 -translate-x-1/2 blur-[14px]"
          style={{
            opacity: shadowOpacity,
            scaleX: shadowScale,
            bottom: -geometry.frontVisible * 0.5,
            width: geometry.width * 1.06,
            height: Math.max(48, geometry.depth * 0.3),
            background:
              'radial-gradient(ellipse at center, rgba(48,42,36,0.55) 0%, rgba(48,42,36,0.2) 46%, transparent 74%)',
          }}
        />

        {/* Ambient light the box gives off as it opens */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{
            opacity: light,
            width: geometry.width * 2.1,
            height: geometry.depth * 1.9,
            background:
              'radial-gradient(ellipse at center, rgba(255,238,208,0.55) 0%, rgba(255,232,200,0.16) 42%, transparent 68%)',
          }}
        />

        {/* The object, seen slightly from above */}
        <div
          style={{
            width: geometry.width,
            height: geometry.depth + geometry.frontVisible,
            transform: `perspective(1800px) rotateX(${geometry.tilt}deg)`,
            transformOrigin: 'center 40%',
          }}
        >
          <JewelryBoxInterior geometry={geometry} light={light} asset={assets.base} />

          {/* Treasures laid in the velvet, later lifting out of it */}
          <div
            className="absolute"
            style={{
              left: geometry.cavityInset,
              top: geometry.cavityInset,
              width: cavityWidth,
              height: cavityHeight,
            }}
          >
            {treasures.map((placement, index) => (
              <JewelryReveal
                key={placement.slug}
                progress={progress}
                placement={placement}
                index={index}
              />
            ))}
          </div>

          {/* The lid, hinged on the back edge. It overhangs the carcass by a few
              pixels, the way a real casket lid sits over its body. */}
          <div
            className="absolute"
            style={{
              left: -3,
              top: -2,
              width: geometry.width + 6,
              height: geometry.depth + 4,
            }}
          >
            <JewelryBoxLid
              geometry={geometry}
              angle={lidAngle}
              claspGlint={claspGlint}
              claspShift={claspShift}
              asset={assets.lid}
            />
          </div>
        </div>
      </motion.div>
    </div>
  )
}
