import { motion, useTransform, type MotionValue } from 'framer-motion'
import { jewelryBoxConfig } from '../../data/jewelryBox'

interface ScrollNarrativeProps {
  progress: MotionValue<number>
  /** When true (reduced motion) the invitation copy is replaced by the reveal copy. */
  staticMode?: boolean
}

const { eyebrow, headline, instruction, revealKicker, revealLine, timing } = jewelryBoxConfig

/**
 * The two typographic movements of the sequence, cross-fading in the same
 * column so the page reads as a single held composition rather than a stack of
 * sliding panels. Text stays in the DOM and stays selectable.
 */
export function ScrollNarrative({ progress, staticMode = false }: ScrollNarrativeProps) {
  const introOpacity = useTransform(
    progress,
    [0, timing.introOut[0], timing.introOut[2]],
    staticMode ? [0, 0, 0] : [1, 1, 0],
  )
  const introY = useTransform(progress, [0, 0.2], [0, -26])

  const revealOpacity = useTransform(
    progress,
    [timing.revealText[0], timing.revealText[1], timing.revealText[2], timing.revealText[3]],
    staticMode ? [1, 1, 1, 1] : [0, 1, 1, 0],
  )
  const revealY = useTransform(progress, [timing.revealText[0], timing.revealText[1]], [20, 0])

  return (
    <div className="relative">
      {/* ——— Phase 1: the invitation ——— */}
      <motion.div
        className="absolute inset-x-0 top-0"
        style={{ opacity: staticMode ? 0 : introOpacity, y: introY }}
        aria-hidden={staticMode}
      >
        <div className="flex items-center gap-4">
          <span className="label-gold">{eyebrow}</span>
          <span className="hidden h-px w-12 bg-gold/50 sm:block" aria-hidden="true" />
        </div>

        <h2
          id="jewelry-box-title"
          aria-label={headline}
          className="mt-6 font-serif text-[clamp(2.3rem,5.4vw,4.2rem)] font-light leading-[0.94] tracking-[-0.02em] text-ink"
        >
          Every Treasure
          <br />
          Has a <span className="italic">Story.</span>
        </h2>

        <div className="mt-8 flex items-center gap-4">
          <span aria-hidden="true" className="relative block h-10 w-px bg-ink/20">
            <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-gold" />
          </span>
          <span className="font-sans text-[9px] uppercase tracking-[0.34em] text-ink/45">
            {instruction}
          </span>
        </div>
      </motion.div>

      {/* ——— Phase 4: the discovery ——— */}
      <motion.div
        className="absolute inset-x-0 top-0"
        style={{ opacity: revealOpacity, y: revealY }}
        aria-hidden={!staticMode}
      >
        <div className="flex items-center gap-4">
          <span className="label-gold">{revealKicker}</span>
          <span className="hidden h-px w-12 bg-gold/50 sm:block" aria-hidden="true" />
        </div>

        <p className="mt-6 max-w-[22rem] font-serif text-[clamp(2rem,4.4vw,3.4rem)] font-light leading-[1.02] tracking-[-0.02em] text-ink">
          Treasures from
          <br />
          <span className="italic">Another Time.</span>
        </p>

        <p className="mt-6 max-w-[19rem] font-sans text-[13px] font-light leading-[1.9] text-ink/55">
          Each piece is photographed unaltered, then staged beside the painting that shares its
          temperament.
        </p>

        <span className="mt-8 block font-sans text-[9px] uppercase tracking-[0.34em] text-ink/35">
          {revealLine}
        </span>
      </motion.div>

      {/* Reserves the column height so the layout never jumps between phases. */}
      <div className="invisible" aria-hidden="true">
        <div className="flex items-center gap-4">
          <span className="label-gold">{eyebrow}</span>
        </div>
        <h2 className="mt-6 font-serif text-[clamp(2.3rem,5.4vw,4.2rem)] font-light leading-[0.94]">
          Every Treasure
          <br />
          Has a Story.
        </h2>
        <div className="mt-8 flex items-center gap-4">
          <span className="block h-10 w-px" />
          <span className="font-sans text-[9px] uppercase tracking-[0.34em]">Scroll to discover</span>
        </div>
      </div>
    </div>
  )
}
