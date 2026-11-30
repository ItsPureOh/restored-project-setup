import { commonsFile, commonsPage } from '../lib/utils'

/**
 * ARTWORK SOURCE & RIGHTS MANIFEST
 * ----------------------------------------------------------------------------
 * Every painting used on this site is a faithful photographic reproduction of a
 * two-dimensional work that is in the public domain worldwide. Under the
 * Wikimedia Foundation's position — and the position of the holding
 * institutions below — such reproductions carry no new copyright.
 *
 * `sourceUrl` points at the exact Commons file page so each image can be audited.
 * If you swap in a new artwork, update every field, including `rights`.
 */

export interface Artwork {
  id: string
  title: string
  artist: string
  date: string
  medium: string
  holder: string
  sourceUrl: string
  rights: string
  image: string
  /** Tailwind aspect-ratio class used for the plate. */
  aspect: string
  /** Approximate dominant tone, used for matting and fallbacks. */
  tone: string
  note?: string
}

const PD_REPRODUCTION =
  'Public domain — faithful reproduction of a two-dimensional public-domain work (Wikimedia Commons).'

export const artworks: Artwork[] = [
  {
    id: 'pearl-earring',
    title: 'Girl with a Pearl Earring',
    artist: 'Johannes Vermeer',
    date: 'c. 1665',
    medium: 'Oil on canvas',
    holder: 'Mauritshuis, The Hague',
    sourceUrl: commonsPage('1665 Girl with a Pearl Earring.jpg'),
    rights: PD_REPRODUCTION,
    image: commonsFile('1665 Girl with a Pearl Earring.jpg', 1400),
    aspect: 'aspect-[4/5]',
    tone: '#3B3A2E',
    note: 'The pearl in the painting is the exhibition’s first object of longing.',
  },
  {
    id: 'pompadour',
    title: 'Madame de Pompadour',
    artist: 'François Boucher',
    date: '1759',
    medium: 'Oil on canvas',
    holder: 'Museum collection (see file record)',
    sourceUrl: commonsPage('François Boucher - Madame de Pompadour, 1759.jpg'),
    rights: PD_REPRODUCTION,
    image: commonsFile('François Boucher - Madame de Pompadour, 1759.jpg', 1400),
    aspect: 'aspect-[3/4]',
    tone: '#8C7A63',
    note: 'Rococo silk, powder, and the politics of being looked at.',
  },
  {
    id: 'the-swing',
    title: 'The Swing',
    artist: 'Jean-Honoré Fragonard',
    date: 'c. 1767',
    medium: 'Oil on canvas',
    holder: 'The Wallace Collection, London',
    sourceUrl: commonsPage('Fragonard, The Swing.jpg'),
    rights: PD_REPRODUCTION,
    image: commonsFile('Fragonard, The Swing.jpg', 1400),
    aspect: 'aspect-[4/5]',
    tone: '#6F7B58',
    note: 'A garden invented for pleasure, painted as if it were a secret.',
  },
  {
    id: 'straw-hat',
    title: 'Self-Portrait in a Straw Hat',
    artist: 'Élisabeth Vigée Le Brun',
    date: '1782',
    medium: 'Oil on canvas',
    holder: 'The National Gallery, London',
    sourceUrl: commonsPage(
      'Self-portrait in a Straw Hat by Elisabeth-Louise Vigée-Lebrun - 1782.jpg',
    ),
    rights: PD_REPRODUCTION,
    image: commonsFile(
      'Self-portrait in a Straw Hat by Elisabeth-Louise Vigée-Lebrun - 1782.jpg',
      1400,
    ),
    aspect: 'aspect-[3/4]',
    tone: '#7A6A52',
    note: 'The painter as her own muse, wearing light like an accessory.',
  },
  {
    id: 'soul-of-the-rose',
    title: 'The Soul of the Rose',
    artist: 'John William Waterhouse',
    date: '1908',
    medium: 'Oil on canvas',
    holder: 'Private collection',
    sourceUrl: commonsPage('The Soul of the Rose - Waterhouse.jpg'),
    rights: PD_REPRODUCTION,
    image: commonsFile('The Soul of the Rose - Waterhouse.jpg', 1400),
    aspect: 'aspect-[3/4]',
    tone: '#55603F',
    note: 'Pre-Raphaelite longing, one rose held against a wall of them.',
  },
  {
    id: 'ruysch-flowers',
    title: 'Flower Still Life',
    artist: 'Rachel Ruysch',
    date: '1710',
    medium: 'Oil on canvas',
    holder: 'Museum collection (see file record)',
    sourceUrl: commonsPage('Rachel Ruysch - flower still life - 1710.jpg'),
    rights: PD_REPRODUCTION,
    image: commonsFile('Rachel Ruysch - flower still life - 1710.jpg', 1400),
    aspect: 'aspect-[3/4]',
    tone: '#4A4231',
    note: 'Dutch Golden Age abundance, arranged to be examined slowly.',
  },
  {
    id: 'kalf-silver-jug',
    title: 'Still Life with a Silver Jug and a Porcelain Bowl',
    artist: 'Willem Kalf',
    date: 'c. 1655–1660',
    medium: 'Oil on canvas',
    holder: 'Rijksmuseum, Amsterdam',
    sourceUrl: commonsPage(
      'Willem Kalf - Stilleven met zilveren schenkkan - Google Art Project.jpg',
    ),
    rights: PD_REPRODUCTION,
    image: commonsFile(
      'Willem Kalf - Stilleven met zilveren schenkkan - Google Art Project.jpg',
      1400,
    ),
    aspect: 'aspect-[9/10]',
    tone: '#2B2A24',
    note: 'Chiaroscuro built out of one polished object catching the window.',
  },
]

export const artworkById = (id: string): Artwork => {
  const found = artworks.find((artwork) => artwork.id === id)
  if (!found) {
    throw new Error(`Unknown artwork id: ${id}`)
  }
  return found
}
