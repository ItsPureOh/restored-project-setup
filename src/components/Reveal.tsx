import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import { cn } from '../lib/utils'

interface RevealProps {
  children: ReactNode
  className?: string
  /** Stagger in seconds. */
  delay?: number
  /** Distance travelled, in pixels. */
  y?: number
  as?: 'div' | 'section' | 'figure' | 'li' | 'article'
}

/**
 * Slow, catalogue-like entrance. Content is present in the DOM from the start
 * (only opacity/translate animate) so it is reachable for screen readers and
 * keyboard users even while off-screen motion is disabled.
 */
export function Reveal({ children, className, delay = 0, y = 26 }: RevealProps) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      className={cn(className)}
      initial={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
      transition={{ duration: 1.05, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}

interface GoldRuleProps {
  className?: string
  delay?: number
}

/** A hairline that draws itself in — the recurring "exhibition" separator. */
export function GoldRule({ className, delay = 0 }: GoldRuleProps) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.span
      aria-hidden="true"
      className={cn('block h-px w-full origin-left bg-gold/45', className)}
      initial={reduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: '-5% 0px' }}
      transition={{ duration: 1.4, delay, ease: [0.16, 1, 0.3, 1] }}
    />
  )
}
