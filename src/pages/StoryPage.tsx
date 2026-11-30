import { Link } from 'react-router-dom'
import { Seo } from '../components/Seo'
import { Reveal, GoldRule } from '../components/Reveal'
import { ArtworkJewelryComposition } from '../components/ArtworkJewelryComposition'
import { MuseumCaption } from '../components/MuseumCaption'
import { EtsyLink } from '../components/EtsyLink'
import { FrameImage } from '../components/FrameImage'
import { brand, etsyCta, social } from '../data/brand'
import { artworks, artworkById } from '../data/artworks'
import { products } from '../data/products'

const principles = [
  {
    title: 'Editorial illustrations, clearly labelled',
    copy: 'Compositions pair paintings with product photography. They are illustrations of an idea — never presented as photographs of a piece in wear. The unaltered photograph always travels alongside.',
  },
  {
    title: 'Nothing invented about the objects',
    copy: 'Materials, measurements and prices are only stated once verified. Where a detail is unconfirmed, the page says it is confirmed on the Etsy listing rather than inventing a number.',
  },
  {
    title: 'Paintings we can stand behind',
    copy: 'Every artwork is a public-domain reproduction from a museum open-access collection, with source and rights recorded in the exhibition manifest.',
  },
  {
    title: 'No pressure, no theatre',
    copy: 'No countdowns, no artificial scarcity, no invented reviews. The exhibition exists to be looked at; the shop simply waits at the end of it.',
  },
]

export function StoryPage() {
  const portrait = artworkById('straw-hat')
  const rose = artworkById('soul-of-the-rose')
  const openingPiece = products.find((product) => product.artworkId === 'straw-hat') ?? products[0]
  const closingPiece = products.find((product) => product.artworkId === 'soul-of-the-rose') ?? products[0]

  return (
    <>
      <Seo
        title="Our Story — Between Art and Adornment"
        description="ADORIMMY explores the meeting point of classical art, romantic imagination and vintage-inspired jewellery. A collection of little treasures shaped by the beauty of another time."
        image={portrait.image}
        path="/story"
      />

      <header className="relative overflow-hidden border-b border-ink/12 bg-ivory">
        <div className="pointer-events-none absolute inset-0 paper-grain opacity-[0.16]" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1400px] px-5 pb-16 pt-14 sm:px-8 sm:pb-20 sm:pt-20 lg:px-14">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <div className="flex items-center gap-4">
                <span className="label-gold">Our Story</span>
                <span className="h-px w-10 bg-gold/50" aria-hidden="true" />
                <span className="label text-ink/40">{brand.exhibitionLine}</span>
              </div>
              <h1 className="mt-6 font-serif text-[clamp(2.4rem,6.4vw,4.8rem)] font-light leading-[0.92] tracking-[-0.03em]">
                Between Art
                <br />
                and <span className="italic">Adornment.</span>
              </h1>
              <p className="mt-7 max-w-lg font-serif text-[20px] italic leading-[1.55] text-ink/65">
                {brand.name} explores the meeting point of classical art, romantic imagination and
                vintage-inspired jewellery. A collection of little treasures shaped by the beauty of
                another time.
              </p>
              <p className="body-copy mt-6 max-w-lg">
                The project began with a simple observation: in almost every portrait that survives
                from the sixteenth to the nineteenth century, the jewellery is the part that has
                travelled furthest to reach us. The sitter is a painted surface. The earring was once
                a real thing, worn on a real afternoon. This exhibition is an attempt to put the two
                back together — one composition at a time.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <EtsyLink variant="solid">{etsyCta.shop}</EtsyLink>
                <Link to="/gallery" className="editorial-link">
                  Walk the gallery
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8">
              <ArtworkJewelryComposition
                artwork={portrait}
                product={openingPiece}
                priority
                className="mx-auto max-w-[26rem]"
              />
              <MuseumCaption
                artwork={portrait}
                label="Opening plate"
                title="Self-Portrait in a Straw Hat"
                note={portrait.note}
                href={portrait.sourceUrl}
                className="mt-5"
              />
            </Reveal>
          </div>
        </div>
      </header>

      {/* ——— Three movements ——— */}
      <section className="bg-ivory">
        <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-20 lg:px-14">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-4">
              <span className="label-gold">The idea</span>
              <p className="mt-6 font-serif text-[clamp(1.6rem,3vw,2.2rem)] font-light leading-[1.25] text-ink">
                “Objects of affection, kept in the light of a painting.”
              </p>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-7 lg:col-start-6">
              <div className="space-y-6">
                <p className="body-copy">
                  We are drawn to the jewellery that appears in old paintings: the pearl that catches
                  Vermeer's window, the cameo at a powdered throat, the dark stone in a Dutch still
                  life. Those objects were made to be looked at slowly — and to be worn.
                </p>
                <p className="body-copy">
                  Rather than photograph pieces against a blank studio wall, each one is staged with
                  the painting that shares its temperament. A butterfly pendant is placed in a
                  Romantic garden. A filigree ring is set where a candle was already burning.
                </p>
                <p className="body-copy">
                  What we sell is vintage-inspired, art-inspired jewellery: pieces made to echo another
                  era rather than to impersonate it. We describe them as such, and we say so plainly
                  in every listing.
                </p>
              </div>
            </Reveal>
          </div>

          <GoldRule className="mt-16" />
        </div>
      </section>

      {/* ——— Wide composition band ——— */}
      <section className="border-y border-ink/12 bg-parchment/30">
        <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-20 lg:px-14">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-6">
              <div className="border border-ink/10 bg-[#F8F5EE] p-3 shadow-frame sm:p-4">
                <FrameImage
                  src={rose.image}
                  alt={`${rose.title} by ${rose.artist}, ${rose.date}. Public domain reproduction.`}
                  ratio="aspect-[3/4]"
                  fit="cover"
                />
              </div>
              <MuseumCaption artwork={rose} label="Plate" title={rose.title} href={rose.sourceUrl} className="mt-4" />
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8">
              <span className="label-gold">The room we keep returning to</span>
              <h2 className="mt-5 font-serif text-[clamp(1.9rem,4vw,3rem)] font-light leading-[1.02]">
                Romanticism, with the
                <br />
                <span className="italic">door left open.</span>
              </h2>
              <p className="body-copy mt-6">
                Rossetti, Waterhouse and the Pre-Raphaelites painted longing as a physical condition:
                the held rose, the turned shoulder, the hand that cannot quite reach. Our butterfly and
                floral pieces belong to that weather.
              </p>
              <div className="mt-8">
                <ArtworkJewelryComposition
                  artwork={rose}
                  product={closingPiece}
                  framed={false}
                  parallax={false}
                  className="max-w-[22rem]"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ——— Principles ——— */}
      <section className="bg-ivory">
        <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-20 lg:px-14">
          <Reveal className="max-w-2xl">
            <span className="label-gold">How this exhibition is put together</span>
            <h2 className="mt-4 font-serif text-[clamp(1.9rem,4vw,3rem)] font-light leading-[1.02]">
              Four rules we do not <span className="italic">bend.</span>
            </h2>
          </Reveal>

          <ol className="mt-12 grid grid-cols-1 gap-x-14 gap-y-10 md:grid-cols-2">
            {principles.map((principle, index) => (
              <li key={principle.title} className="border-t border-ink/15 pt-5">
                <Reveal delay={(index % 2) * 0.06}>
                  <div className="flex items-baseline gap-4">
                    <span className="label text-ink/35">{String(index + 1).padStart(2, '0')}</span>
                    <h3 className="font-serif text-[21px] font-light leading-tight">{principle.title}</h3>
                  </div>
                  <p className="mt-3 max-w-md font-sans text-[13px] font-light leading-[1.9] text-ink/60">
                    {principle.copy}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ——— Artwork credits ——— */}
      <section className="border-t border-ink/12 bg-parchment/30">
        <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-20 lg:px-14">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="label-gold">Manifest</span>
              <h2 className="mt-4 font-serif text-[clamp(1.8rem,3.6vw,2.6rem)] font-light leading-[1.02]">
                The paintings in this <span className="italic">exhibition.</span>
              </h2>
            </div>
            <p className="max-w-sm font-sans text-[11px] leading-relaxed text-ink/45">
              All works are public-domain reproductions of two-dimensional art. Each title links to
              its exact source record.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {artworks.map((artwork, index) => (
              <Reveal key={artwork.id} delay={(index % 3) * 0.05}>
                <MuseumCaption
                  artwork={artwork}
                  label={`Plate ${String(index + 1).padStart(2, '0')}`}
                  title={artwork.title}
                  href={artwork.sourceUrl}
                />
              </Reveal>
            ))}
          </div>

          <div className="mt-16 flex flex-col items-start justify-between gap-6 border border-ink/15 px-6 py-10 sm:flex-row sm:items-center sm:px-10">
            <div>
              <span className="label-gold">The last room</span>
              <p className="mt-3 max-w-md font-serif text-[clamp(1.5rem,3vw,2.1rem)] font-light leading-tight">
                Come and collect something <span className="italic">small and luminous.</span>
              </p>
            </div>
            <div className="flex flex-col items-start gap-4 sm:items-end">
              <EtsyLink variant="solid">{etsyCta.shop}</EtsyLink>
              <div className="flex gap-5">
                <a href={social.instagram} target="_blank" rel="noopener noreferrer" className="label text-ink/45 hover:text-gold">
                  Instagram
                </a>
                <a href={social.pinterest} target="_blank" rel="noopener noreferrer" className="label text-ink/45 hover:text-gold">
                  Pinterest
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
