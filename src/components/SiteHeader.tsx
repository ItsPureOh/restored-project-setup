import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'
import { brand, etsy, etsyCta, navLinks, social } from '../data/brand'
import { EtsyLink } from './EtsyLink'
import { cn } from '../lib/utils'

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header
      className={cn(
        'sticky top-0 z-50 transition-colors duration-500 ease-exhibition',
        scrolled ? 'border-b border-ink/12 bg-ivory/92 backdrop-blur-md' : 'border-b border-transparent bg-ivory',
      )}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-5 py-4 sm:px-8 sm:py-5 lg:px-14">
        <Link
          to="/"
          aria-label="ADORIMMY — home"
          className="group flex items-baseline gap-3"
        >
          <span className="font-display text-[17px] uppercase tracking-[0.42em] text-ink transition-colors duration-500 group-hover:text-gold sm:text-[19px]">
            {brand.name}
          </span>
          <span className="hidden font-sans text-[8px] uppercase tracking-[0.3em] text-ink/40 xl:inline">
            Fine Art Jewellery
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                cn(
                  'relative font-sans text-[10px] uppercase tracking-[0.28em] transition-colors duration-500',
                  isActive ? 'text-ink' : 'text-ink/70 hover:text-ink',
                )
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute -bottom-1.5 left-0 h-px w-full origin-left bg-gold transition-transform duration-500 ease-exhibition',
                      isActive ? 'scale-x-100' : 'scale-x-0',
                    )}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <EtsyLink variant="text" className="hidden lg:inline-flex" ariaLabel={`${etsyCta.shopShort} (opens Etsy in a new tab)`}>
            {etsyCta.shopShort}
          </EtsyLink>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="flex items-center gap-2 border border-ink/20 px-4 py-2.5 font-sans text-[9px] uppercase tracking-[0.28em] text-ink transition-colors duration-500 hover:border-gold hover:text-gold lg:hidden"
          >
            {open ? <X aria-hidden="true" strokeWidth={1.25} className="h-3.5 w-3.5" /> : null}
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-x-0 bottom-0 top-[61px] z-40 overflow-y-auto border-t border-ink/12 bg-ivory lg:hidden"
          >
            <div className="paper-grain relative flex min-h-full flex-col justify-between px-6 pb-12 pt-10">
              <nav aria-label="Mobile" className="flex flex-col">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.to}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.06 * index, ease: [0.16, 1, 0.3, 1] }}
                    className="border-b border-ink/12"
                  >
                    <Link
                      to={link.to}
                      className="flex items-baseline justify-between py-5"
                      onClick={() => setOpen(false)}
                    >
                      <span className="font-serif text-[28px] font-light leading-none">{link.label}</span>
                      <span className="label text-ink/35">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </Link>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="border-b border-ink/12"
                >
                  <a
                    href={etsy.shopUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-baseline justify-between py-5"
                  >
                    <span className="font-serif text-[28px] font-light italic leading-none">{etsyCta.shopShort}</span>
                    <ArrowUpRight aria-hidden="true" strokeWidth={1.25} className="h-4 w-4 text-gold" />
                  </a>
                </motion.div>
              </nav>

              <div className="mt-12 space-y-5">
                <p className="font-serif text-[15px] italic leading-relaxed text-ink/60">
                  {brand.signature} Purchases are completed on Etsy.
                </p>
                <div className="flex flex-wrap gap-x-6 gap-y-2">
                  <a href={social.instagram} target="_blank" rel="noopener noreferrer" className="label hover:text-gold">
                    Instagram
                  </a>
                  <a href={social.pinterest} target="_blank" rel="noopener noreferrer" className="label hover:text-gold">
                    Pinterest
                  </a>
                  <a href={`mailto:${brand.contactEmail}`} className="label hover:text-gold">
                    Contact
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
