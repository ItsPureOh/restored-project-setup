import { Link } from 'react-router-dom'
import { Seo } from '../components/Seo'
import { FrameImage } from '../components/FrameImage'
import { EtsyLink } from '../components/EtsyLink'

export function NotFoundPage() {
  return (
    <>
      <Seo
        title="Plate not found"
        description="This plate has been moved or was never hung. Return to the exhibition to continue."
      />
      <section className="relative overflow-hidden bg-ivory">
        <div className="pointer-events-none absolute inset-0 paper-grain opacity-[0.16]" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-12 lg:px-14">
          <div className="lg:col-span-6">
            <span className="label-gold">Error 404</span>
            <h1 className="mt-5 font-serif text-[clamp(2.4rem,6vw,4.4rem)] font-light leading-[0.95]">
              This plate is not
              <br />
              <span className="italic">on the wall.</span>
            </h1>
            <p className="body-copy mt-6 max-w-md">
              The work may have been moved to another room, or the link may belong to an exhibition
              that has not opened yet.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link to="/" className="group inline-flex items-center gap-3 border border-ink bg-ink px-7 py-4 font-sans text-[10px] uppercase tracking-[0.3em] text-ivory transition-colors duration-500 hover:border-burgundy hover:bg-burgundy">
                Return to the exhibition
              </Link>
              <EtsyLink variant="text">Shop on Etsy</EtsyLink>
            </div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <div className="border border-ink/10 bg-[#F8F5EE] p-3 shadow-plate sm:p-4">
              <FrameImage
                src="https://commons.wikimedia.org/wiki/Special:FilePath/Fragonard%2C%20The%20Swing.jpg?width=1000"
                alt="Fragonard, The Swing, c. 1767 — a public domain painting used as an empty-frame placeholder."
                ratio="aspect-[4/5]"
                fit="cover"
                fallbackLabel="Empty frame"
              />
            </div>
            <p className="mt-4 border-t border-ink/15 pt-3 font-sans text-[10px] uppercase tracking-[0.2em] text-ink/40">
              Fragonard, The Swing, c. 1767 — public domain
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
