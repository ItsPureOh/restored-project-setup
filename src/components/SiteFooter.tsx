import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { brand, etsy, etsyCta, navLinks, social } from '../data/brand'
import { collections } from '../data/collections'
import { EtsyLink } from './EtsyLink'

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden bg-gallery text-ivory">
      <div className="pointer-events-none absolute inset-0 paper-grain opacity-[0.14]" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1400px] px-5 pb-10 pt-16 sm:px-8 sm:pt-20 lg:px-14">
        <div className="grid grid-cols-1 gap-12 border-b border-ivory/15 pb-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-[16px] uppercase tracking-[0.42em] text-ivory">
              {brand.name}
            </p>
            <p className="mt-6 max-w-sm font-serif text-[26px] font-light italic leading-[1.25]">
              {brand.signature}
            </p>
            <p className="mt-5 max-w-sm font-sans text-[13px] font-light leading-[1.9] text-ivory/60">
              An exhibition of vintage-inspired, art-inspired jewellery. Every piece is presented
              with the painting that inspired its staging — and every purchase is completed on
              Etsy, where the full description, material list and measurements live.
            </p>
            <div className="mt-8">
              <EtsyLink variant="solid" tone="dark" ariaLabel={`${etsyCta.shop} — opens Etsy in a new tab`}>
                {etsyCta.shop}
              </EtsyLink>
            </div>
          </div>

          <nav aria-label="Footer" className="md:col-span-3 md:col-start-7">
            <p className="label text-ivory/45">Exhibition</p>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="font-sans text-[11px] uppercase tracking-[0.24em] text-ivory/75 transition-colors duration-500 hover:text-ivory"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={etsy.shopUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-sans text-[11px] uppercase tracking-[0.24em] text-gold transition-colors duration-500 hover:text-ivory"
                >
                  {etsyCta.shopShort}
                  <ArrowUpRight aria-hidden="true" strokeWidth={1.25} className="h-3 w-3" />
                </a>
              </li>
            </ul>
          </nav>

          <div className="md:col-span-2">
            <p className="label text-ivory/45">Rooms</p>
            <ul className="mt-5 space-y-3">
              {collections.map((collection) => (
                <li key={collection.id}>
                  <Link
                    to={`/collections/${collection.slug}`}
                    className="font-serif text-[14px] italic leading-tight text-ivory/70 transition-colors duration-500 hover:text-ivory"
                  >
                    {collection.numeral}. {collection.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="label text-ivory/45">Elsewhere</p>
            <ul className="mt-5 space-y-3">
              <li>
                <a href={social.instagram} target="_blank" rel="noopener noreferrer" className="font-sans text-[11px] uppercase tracking-[0.24em] text-ivory/70 hover:text-ivory">
                  Instagram
                </a>
              </li>
              <li>
                <a href={social.pinterest} target="_blank" rel="noopener noreferrer" className="font-sans text-[11px] uppercase tracking-[0.24em] text-ivory/70 hover:text-ivory">
                  Pinterest
                </a>
              </li>
              <li>
                <a href={`mailto:${brand.contactEmail}`} className="font-sans text-[11px] uppercase tracking-[0.24em] text-ivory/70 hover:text-ivory">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-ivory/40">
            © {year} {brand.name} — {brand.edition}
          </p>
          <p className="max-w-xl font-sans text-[10px] leading-relaxed tracking-[0.06em] text-ivory/35">
            Paintings reproduced are in the public domain. Compositions are original editorial
            illustrations; product photographs are shown unaltered. Vintage-inspired pieces are
            described as such and are not represented as historical antiques.
          </p>
        </div>
      </div>
    </footer>
  )
}
