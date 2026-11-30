import { useId } from 'react'
import { motion, type MotionValue } from 'framer-motion'
import { jewelryBoxConfig, type BoxGeometry } from '../../data/jewelryBox'

interface JewelryBoxLidProps {
  geometry: BoxGeometry
  /** Lid rotation in degrees, driven by scroll. */
  angle: MotionValue<number>
  /** Specular sweep across the clasp during the unlock phase. */
  claspGlint: MotionValue<number>
  /** Clasp plate releasing. */
  claspShift: MotionValue<number>
  /** Photographic lid plate, when supplied (see src/data/jewelryBox.ts). */
  asset?: string | null
}

const { palette } = jewelryBoxConfig

/**
 * Antique gilt ornament, drawn as vector so it scales cleanly on every screen
 * and never costs a network request. Corners, inlay border and a central
 * medallion — deliberately restrained, like an engraved plate.
 */
function GiltOrnament({ className }: { className?: string }) {
  const gradientId = `gilt-${useId().replace(/:/g, '')}`

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 70"
      preserveAspectRatio="none"
      className={className}
      style={{ width: '100%', height: '100%' }}
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={palette.goldLight} />
          <stop offset="42%" stopColor={palette.goldMid} />
          <stop offset="100%" stopColor={palette.goldDark} />
        </linearGradient>
      </defs>
      <g fill="none" stroke={`url(#${gradientId})`} strokeWidth="0.4">
        <rect x="3.2" y="3.2" width="93.6" height="63.6" rx="1.2" opacity="0.55" />
        <rect x="4.6" y="4.6" width="90.8" height="60.8" rx="0.8" opacity="0.3" />

        {/* corner flourishes */}
        <path d="M6.4 19 C6.4 11.4 12 6.4 19.6 6.4" opacity="0.75" />
        <path d="M93.6 19 C93.6 11.4 88 6.4 80.4 6.4" opacity="0.75" />
        <path d="M6.4 51 C6.4 58.6 12 63.6 19.6 63.6" opacity="0.75" />
        <path d="M93.6 51 C93.6 58.6 88 63.6 80.4 63.6" opacity="0.75" />

        {/* filigree scrolls */}
        <path d="M19.6 16 C26 22 30 27 34 35" opacity="0.35" />
        <path d="M19.6 54 C26 48 30 43 34 35" opacity="0.35" />
        <path d="M80.4 16 C74 22 70 27 66 35" opacity="0.35" />
        <path d="M80.4 54 C74 48 70 43 66 35" opacity="0.35" />

        {/* central medallion */}
        <circle cx="50" cy="35" r="8.2" opacity="0.5" />
        <circle cx="50" cy="35" r="5.4" opacity="0.32" />
        <path d="M50 24.4 L54.6 35 L50 45.6 L45.4 35 Z" opacity="0.4" />
      </g>
    </svg>
  )
}

/**
 * The lid. It rotates around the box's back edge (`transform-origin: center top`)
 * with a real perspective, and carries two faces: walnut exterior and burgundy
 * velvet lining. `backface-visibility` swaps them exactly at 90° — the same
 * mechanism a physical lid uses as it turns away from the camera.
 */
export function JewelryBoxLid({
  geometry,
  angle,
  claspGlint,
  claspShift,
  asset = null,
}: JewelryBoxLidProps) {
  const lidLip = Math.max(8, Math.round(geometry.depth * 0.035))

  return (
    <div
      className="absolute inset-0"
      style={{ perspective: `${geometry.lidPerspective}px`, pointerEvents: 'none' }}
      aria-hidden="true"
    >
      <motion.div
        className="absolute inset-0"
        style={{
          rotateX: angle,
          transformOrigin: 'center top',
          transformStyle: 'preserve-3d',
          willChange: 'transform',
        }}
      >
        {/* ——— Lid exterior ——— */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{
            backfaceVisibility: 'hidden',
            borderRadius: 5,
            transform: 'translateZ(1.2px)',
            background: asset
              ? `center / cover no-repeat url(${asset})`
              : `linear-gradient(168deg, ${palette.woodLight} 0%, ${palette.woodMid} 38%, ${palette.woodDark} 100%)`,
            boxShadow:
              'inset 0 1px 0 rgba(255,238,206,0.24), inset 0 0 0 1px rgba(0,0,0,0.45), inset 0 -18px 26px -18px rgba(0,0,0,0.7)',
          }}
        >
          <div className="absolute inset-0 paper-grain opacity-[0.18] mix-blend-overlay" />
          <div className="absolute inset-[7px]" style={{ opacity: 0.9 }}>
            <GiltOrnament />
          </div>

          <span
            className="absolute inset-x-0 bottom-[7%] text-center font-sans text-[7px] uppercase opacity-70"
            style={{ color: palette.goldLight, letterSpacing: '0.46em' }}
          >
            ADORIMMY
          </span>

          {/* Clasp on the front edge */}
          <div
            className="absolute left-1/2 -translate-x-1/2 overflow-hidden"
            style={{
              bottom: -14,
              width: Math.max(34, geometry.width * 0.085),
              height: Math.max(22, geometry.width * 0.055),
              borderRadius: 3,
              background: `linear-gradient(180deg, ${palette.goldLight}, ${palette.goldMid} 45%, ${palette.goldDark})`,
              boxShadow: '0 1px 0 rgba(255,244,220,0.5) inset, 0 6px 14px -6px rgba(0,0,0,0.6)',
            }}
          >
            <motion.span
              className="absolute inset-0"
              style={{
                opacity: claspGlint,
                background:
                  'linear-gradient(100deg, transparent 20%, rgba(255,255,255,0.85) 48%, transparent 70%)',
              }}
            />
            <motion.svg
              viewBox="0 0 20 20"
              className="absolute inset-0 m-auto h-[62%] w-[62%]"
              style={{ opacity: claspShift }}
              fill="none"
              stroke="rgba(60,40,18,0.75)"
              strokeWidth="1.1"
            >
              <circle cx="10" cy="8" r="3" />
              <path d="M10 11 L10 15" />
            </motion.svg>
          </div>
        </div>

        {/* ——— Lid lining (visible once past vertical) ——— */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{
            backfaceVisibility: 'hidden',
            borderRadius: 5,
            transform: 'rotateX(180deg) translateZ(1.2px)',
            background: asset
              ? `center / cover no-repeat url(${asset})`
              : `radial-gradient(120% 90% at 50% 0%, ${palette.velvetLight} 0%, ${palette.velvetMid} 50%, ${palette.velvetDeep} 100%)`,
            boxShadow:
              'inset 0 0 0 1px rgba(0,0,0,0.5), inset 0 0 24px 4px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,220,200,0.1)',
          }}
        >
          <div className="absolute inset-[6%] border" style={{ borderColor: 'rgba(200,162,112,0.38)' }} />
          <div className="absolute inset-[8.5%] border" style={{ borderColor: 'rgba(200,162,112,0.16)' }} />

          {/* silk ribbon */}
          <div
            className="absolute left-1/2 top-[42%] h-[46%] w-[14%] -translate-x-1/2"
            style={{
              background:
                'linear-gradient(90deg, rgba(0,0,0,0.35), rgba(198,164,106,0.35) 45%, rgba(0,0,0,0.4))',
              clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 82%, 0 100%)',
              opacity: 0.55,
            }}
          />
        </div>

        {/* Lid thickness at the front edge — travels with the lid */}
        <div
          className="absolute left-0 w-full"
          style={{
            top: '100%',
            height: lidLip,
            borderRadius: '0 0 4px 4px',
            background: `linear-gradient(180deg, ${palette.woodMid}, ${palette.woodDark})`,
            boxShadow: 'inset 0 1px 0 rgba(255,236,204,0.22), 0 3px 6px -3px rgba(0,0,0,0.6)',
          }}
        />
      </motion.div>
    </div>
  )
}
