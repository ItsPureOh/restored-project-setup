import { motion, useTransform, type MotionValue } from 'framer-motion'
import { jewelryBoxConfig, type BoxGeometry } from '../../data/jewelryBox'

interface JewelryBoxInteriorProps {
  geometry: BoxGeometry
  /** 0 = closed & dark, 1 = lid open and daylight inside. */
  light: MotionValue<number>
  asset?: string | null
}

const { palette } = jewelryBoxConfig

/**
 * The body of the box: walnut carcass, gilt inlay, velvet cavity with an inner
 * fall of shadow, brass hinges on the back edge, and the front face with its
 * feet and catch. Drawn rather than photographed so it stays crisp at any size.
 */
export function JewelryBoxInterior({ geometry, light, asset = null }: JewelryBoxInteriorProps) {
  // While the lid is still down, the cavity sits in its own shadow.
  const lidShadow = useTransform(light, [0, 1], [0.92, 0.22])
  const { width, depth, rim, cavityInset, frontVisible } = geometry

  return (
    <div className="absolute left-0 top-0" style={{ width, height: depth }} aria-hidden="true">
      {/* ——— Top surface / wood rim ——— */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{
          borderRadius: 5,
          background: asset
            ? `center / cover no-repeat url(${asset})`
            : `linear-gradient(157deg, ${palette.woodEdge} 0%, ${palette.woodMid} 30%, ${palette.woodDark} 100%)`,
          boxShadow:
            'inset 0 1px 0 rgba(255,240,212,0.28), inset 0 0 0 1px rgba(0,0,0,0.5), inset 0 -14px 22px -14px rgba(0,0,0,0.75), 0 26px 48px -30px rgba(48,42,36,0.85)',
        }}
      >
        <div className="absolute inset-0 paper-grain opacity-[0.2] mix-blend-overlay" />
        <div
          className="absolute"
          style={{ inset: rim, border: `1px solid ${palette.goldMid}`, opacity: 0.45, borderRadius: 2 }}
        />
        <div
          className="absolute"
          style={{ inset: rim + 4, border: `1px solid ${palette.goldDark}`, opacity: 0.3, borderRadius: 2 }}
        />
      </div>

      {/* ——— Velvet cavity ——— */}
      <div
        className="absolute overflow-hidden"
        style={{
          inset: cavityInset,
          borderRadius: 2,
          background: `radial-gradient(115% 100% at 50% 0%, ${palette.velvetLight} 0%, ${palette.velvetMid} 46%, ${palette.velvetDeep} 100%)`,
          boxShadow:
            'inset 0 26px 34px -8px rgba(10,3,6,0.9), inset 0 -12px 22px -10px rgba(10,3,6,0.6), inset 0 0 0 1px rgba(0,0,0,0.6)',
        }}
      >
        <div className="absolute inset-0 paper-grain opacity-[0.16] mix-blend-overlay" />

        {/* daylight falling in as the lid opens */}
        <motion.div
          className="absolute inset-0"
          style={{
            opacity: light,
            background:
              'radial-gradient(80% 60% at 50% 0%, rgba(255,236,206,0.32) 0%, rgba(255,214,190,0.1) 45%, transparent 75%)',
          }}
        />

        {/* the lid's own shadow, cast down the back wall */}
        <motion.div
          className="absolute inset-x-0 top-0 h-1/2"
          style={{
            opacity: lidShadow,
            background: 'linear-gradient(180deg, rgba(8,2,5,0.85), transparent)',
          }}
        />
      </div>

      {/* ——— Hinges on the back edge ——— */}
      {[26, 74].map((left) => (
        <div
          key={left}
          className="absolute"
          style={{
            left: `${left}%`,
            top: 0,
            width: Math.max(30, width * 0.09),
            height: 7,
            transform: 'translate(-50%, -46%)',
            borderRadius: '2px 2px 1px 1px',
            background: `linear-gradient(180deg, ${palette.goldLight}, ${palette.goldMid} 55%, ${palette.goldDark})`,
            boxShadow: '0 1px 2px rgba(0,0,0,0.55)',
          }}
        >
          <span
            className="absolute left-1/2 top-1/2 h-[3px] w-[3px] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{ background: 'rgba(48,32,14,0.7)' }}
          />
        </div>
      ))}

      {/* ——— Front face ——— */}
      <div
        className="absolute left-0 w-full overflow-hidden"
        style={{
          top: '100%',
          height: Math.max(frontVisible, 24),
          borderRadius: '0 0 5px 5px',
          background: `linear-gradient(180deg, ${palette.woodMid} 0%, ${palette.woodDark} 62%, #1A110C 100%)`,
          boxShadow:
            'inset 0 1px 0 rgba(255,238,206,0.3), inset 0 -1px 0 rgba(0,0,0,0.6), 0 16px 30px -22px rgba(48,42,36,0.9)',
        }}
      >
        <div className="absolute inset-0 paper-grain opacity-[0.18] mix-blend-overlay" />
        <span
          className="absolute inset-x-[8%] top-[22%] h-px"
          style={{
            background: `linear-gradient(90deg, transparent, ${palette.goldMid}, transparent)`,
            opacity: 0.45,
          }}
        />
        <span
          className="absolute left-1/2 top-[26%] h-[38%] w-[9%] -translate-x-1/2"
          style={{
            borderRadius: 2,
            background: `linear-gradient(180deg, ${palette.goldMid}, ${palette.goldDark})`,
            opacity: 0.85,
            boxShadow: '0 1px 2px rgba(0,0,0,0.45)',
          }}
        />
        {[14, 86].map((left) => (
          <span
            key={left}
            className="absolute bottom-0 h-[6px] w-[9%]"
            style={{
              left: `${left}%`,
              transform: 'translateX(-50%)',
              borderTopLeftRadius: 2,
              borderTopRightRadius: 2,
              background: `linear-gradient(180deg, ${palette.goldMid}, ${palette.goldDark})`,
              opacity: 0.9,
            }}
          />
        ))}
      </div>
    </div>
  )
}
