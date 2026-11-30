import { Seo } from '../components/Seo'
import { Reveal } from '../components/Reveal'
import { GalleryArtwork } from '../components/GalleryArtwork'
import { EtsyLink } from '../components/EtsyLink'
import { artworkById } from '../data/artworks'
import { products } from '../data/products'
import { etsyCta } from '../data/brand'
import { roman } from '../lib/utils'

export function GalleryPage() {
  return (
    <>
      <Seo
        title="The Gallery"
        description="Walk the digital gallery: classical paintings paired with real, art-inspired jewellery. Switch each plate between the original painting, the editorial composition and the unaltered product photograph."
        image={artworkById('pearl-earring').image}
        path="/gallery"
      />

      <header className="relative overflow-hidden border-b border-ink/12 bg-ivory">
        <div className="pointer-events-none absolute inset-0 paper-grain opacity-[0.15]" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1400px] px-5 pb-14 pt-14 sm:px-8 sm:pb-16 sm:pt-20 lg:px-14">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7">
              <div className="flex items-center gap-4">
                <span className="label-gold">Rooms I — {roman(products.length)}</span>
                <span className="h-px w-10 bg-gold/50" aria-hidden="true" />
                <span className="label text-ink/40">{products.length} plates</span>
              </div>
              <h1 className="mt-6 font-serif text-[clamp(2.6rem,7vw,5.4rem)] font-light leading-[0.92] tracking-[-0.025em]">
                The Gallery
              </h1>
              <p className="mt-6 max-w-xl font-serif text-[19px] italic leading-[1.6] text-ink/60">
                Paintings that appear to have lost something to the room — and the objects that
                walked out of them.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
              <p className="label text-ink/45">Reading a plate</p>
              <ul className="mt-4 space-y-3 border-t border-ink/15 pt-4">
                <li className="font-sans text-[12px] font-light leading-relaxed text-ink/60">
                  <span className="text-ink">The painting</span> — the public-domain artwork on its own.
                </li>
                <li className="font-sans text-[12px] font-light leading-relaxed text-ink/60">
                  <span className="text-ink">The composition</span> — an editorial illustration; the
                  gold marker opens the piece’s details.
                </li>
                <li className="font-sans text-[12px] font-light leading-relaxed text-ink/60">
                  <span className="text-ink">The piece</span> — the unaltered product photograph.
                </li>
              </ul>
            </Reveal>
          </div>
        </div>
      </header>

      <div className="bg-ivory">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-14">
          {products.map((product, index) => (
            <div
              key={product.id}
              className={index === 0 ? 'pt-14 sm:pt-16' : 'border-t border-ink/12 pt-14 sm:pt-16'}
            >
              <GalleryArtwork
                artwork={artworkById(product.artworkId)}
                product={product}
                index={index}
                total={products.length}
                reverse={index % 2 === 1}
              />
            </div>
          ))}
        </div>

        <div className="mx-auto mt-20 max-w-[1400px] px-5 pb-20 sm:px-8 lg:px-14">
          <div className="flex flex-col items-start justify-between gap-6 border border-ink/15 px-6 py-10 sm:flex-row sm:items-center sm:px-10">
            <div>
              <span className="label-gold">End of the walk</span>
              <p className="mt-3 max-w-md font-serif text-[clamp(1.5rem,3vw,2.1rem)] font-light leading-tight">
                Every plate leads somewhere you can <span className="italic">hold it.</span>
              </p>
            </div>
            <EtsyLink variant="solid">{etsyCta.explore}</EtsyLink>
          </div>
        </div>
      </div>
    </>
  )
}
