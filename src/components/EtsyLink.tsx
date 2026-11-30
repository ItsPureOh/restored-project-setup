import { ArrowUpRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { etsy } from '../data/brand'
import { cn } from '../lib/utils'

type EtsyVariant = 'solid' | 'outline' | 'text'
type EtsyTone = 'light' | 'dark'

interface EtsyLinkProps {
  /** A specific listing URL. When absent the shop URL is used. */
  href?: string | null
  children?: ReactNode
  variant?: EtsyVariant
  tone?: EtsyTone
  className?: string
  ariaLabel?: string
  showArrow?: boolean
}

/**
 * The only purchase pathway on the site.
 * - A configured listing URL opens that listing.
 * - Otherwise the visitor is sent to the shopfront.
 * - While the shop is unconfigured, the development build still renders a live
 *   link (to etsy.com) with a discreet "set Etsy URL" marker, so the exhibition
 *   can be reviewed with working CTAs. A production build refuses to draw a
 *   purchase button that leads nowhere real, and says so instead.
 */
export function EtsyLink({
  href,
  children,
  variant = 'solid',
  tone = 'light',
  className,
  ariaLabel,
  showArrow = true,
}: EtsyLinkProps) {
  const listing = typeof href === 'string' && href.trim().length > 0 ? href : null
  const unconfigured = !listing && !etsy.shopConfigured
  const previewMode = unconfigured && import.meta.env.DEV
  const target = unconfigured && !previewMode ? null : (listing ?? etsy.shopUrl)
  const dark = tone === 'dark'

  const base =
    'group inline-flex items-center justify-center gap-2.5 font-sans uppercase transition-all duration-500 ease-exhibition'

  const variants: Record<EtsyVariant, string> = {
    solid: cn(
      'px-7 py-4 text-[10px] tracking-[0.3em] border',
      dark
        ? 'border-ivory bg-ivory text-ink hover:bg-transparent hover:text-ivory'
        : 'border-ink bg-ink text-ivory hover:bg-burgundy hover:border-burgundy',
    ),
    outline: cn(
      'px-7 py-4 text-[10px] tracking-[0.3em] border',
      dark
        ? 'border-ivory/35 text-ivory hover:border-ivory hover:bg-ivory/10'
        : 'border-ink/30 text-ink hover:border-gold hover:text-gold',
    ),
    text: cn(
      'text-[10px] tracking-[0.28em] pb-1 border-b',
      dark
        ? 'border-ivory/30 text-ivory/80 hover:text-ivory hover:border-ivory'
        : 'border-ink/25 text-ink/75 hover:text-gold hover:border-gold',
    ),
  }

  const label = children ?? 'View on Etsy'

  if (!target) {
    return (
      <span
        className={cn(base, variants.outline, 'cursor-not-allowed opacity-60', className)}
        aria-disabled="true"
        title="Etsy destination not configured yet — add your shop URL in src/data/brand.ts"
      >
        {label}
        <span className="label normal-case tracking-[0.14em] opacity-70">— link not configured</span>
      </span>
    )
  }

  return (
    <a
      href={target}
      target="_blank"
      rel="noopener noreferrer"
      title={
        previewMode
          ? 'Development preview — add your real Etsy shop URL in src/data/brand.ts'
          : undefined
      }
      aria-label={ariaLabel ?? `${typeof label === 'string' ? label : 'View on Etsy'} (opens Etsy in a new tab)`}
      className={cn(base, variants[variant], className)}
    >
      <span>{label}</span>
      {previewMode ? (
        <span className="font-sans text-[7px] tracking-[0.12em] opacity-55">preview</span>
      ) : null}
      {showArrow ? (
        <ArrowUpRight
          aria-hidden="true"
          strokeWidth={1.25}
          className="h-3.5 w-3.5 transition-transform duration-500 ease-exhibition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      ) : null}
    </a>
  )
}
