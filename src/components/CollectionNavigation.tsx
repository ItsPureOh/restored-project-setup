import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { collections } from '../data/collections'

interface CollectionNavigationProps {
  currentSlug: string
}

/**
 * Moves the visitor through the exhibition the way a gallery attendant would:
 * room after room, in order, with no dead ends.
 */
export function CollectionNavigation({ currentSlug }: CollectionNavigationProps) {
  const index = collections.findIndex((collection) => collection.slug === currentSlug)
  if (index === -1) return null

  const previous = collections[(index - 1 + collections.length) % collections.length]
  const next = collections[(index + 1) % collections.length]

  return (
    <nav
      aria-label="Exhibition navigation"
      className="border-t border-ink/12 bg-ivory"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 divide-y divide-ink/12 px-5 sm:px-8 md:grid-cols-2 md:divide-x md:divide-y-0 lg:px-14">
        <Link
          to={`/collections/${previous.slug}`}
          className="group flex items-center gap-5 py-9 transition-colors duration-500 hover:bg-parchment/40 md:pr-8"
        >
          <ArrowLeft
            aria-hidden="true"
            strokeWidth={1.25}
            className="h-4 w-4 shrink-0 text-ink/40 transition-transform duration-500 ease-exhibition group-hover:-translate-x-1"
          />
          <span>
            <span className="label text-ink/45">Previous exhibition</span>
            <span className="mt-2 block font-serif text-[22px] font-light leading-tight">
              {previous.numeral}. {previous.title}
            </span>
          </span>
        </Link>

        <Link
          to={`/collections/${next.slug}`}
          className="group flex items-center justify-between gap-5 py-9 text-right transition-colors duration-500 hover:bg-parchment/40 md:pl-8"
        >
          <span className="ml-auto">
            <span className="label text-ink/45">Next exhibition</span>
            <span className="mt-2 block font-serif text-[22px] font-light leading-tight">
              {next.numeral}. {next.title}
            </span>
          </span>
          <ArrowRight
            aria-hidden="true"
            strokeWidth={1.25}
            className="h-4 w-4 shrink-0 text-ink/40 transition-transform duration-500 ease-exhibition group-hover:translate-x-1"
          />
        </Link>
      </div>
    </nav>
  )
}
