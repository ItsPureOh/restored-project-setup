/**
 * THE FOUR EXHIBITIONS
 * ----------------------------------------------------------------------------
 * Each collection owns its palette, its paintings and its editorial layout.
 * Palettes are passed to components as CSS custom properties so Tailwind can
 * consume them without generating dynamic class names.
 */

export type CollectionId =
  | 'rococo-muse'
  | 'enchanted-garden'
  | 'midnight-reverie'
  | 'cabinet-of-curiosities'

export interface CollectionPalette {
  /** Page/section background */
  surface: string
  /** Primary text on that surface */
  text: string
  /** Secondary text */
  muted: string
  /** Hairlines and rules */
  line: string
  /** Accent — used sparingly */
  accent: string
}

export interface Collection {
  id: CollectionId
  slug: string
  numeral: string
  title: string
  subtitle: string
  /** one-line curatorial statement used in index lists */
  statement: string
  /** long-form exhibition wall text */
  wallText: string
  era: string
  mood: string[]
  tone: 'light' | 'dark'
  palette: CollectionPalette
  coverArtworkId: string
  artworkIds: string[]
  layout: 'split' | 'full-bleed' | 'stacked'
}

export const collections: Collection[] = [
  {
    id: 'rococo-muse',
    slug: 'the-rococo-muse',
    numeral: 'I',
    title: 'The Rococo Muse',
    subtitle: 'Powder, pearls and the art of being admired',
    statement:
      'Cameo necklaces and pearl-style chokers, hung as though they had just left a portrait sitting.',
    wallText:
      'The Rococo Muse gathers the lightest of the exhibitions: cream silk, a painted blush on the cheek, and the kind of ornament that exists to be noticed from across a room. Cameo reliefs, ornate gold-tone pendants and layered pearl-style chokers are staged against Boucher, Vigée Le Brun and Vermeer — artists who understood that a single pearl can carry an entire sentence. These are vintage-inspired pieces, not historical antiques; their materials and measurements are recorded on each Etsy listing.',
    era: 'c. 1665 — 1782',
    mood: ['Cameo', 'Royalcore', 'Pearl-style', 'Gold-tone'],
    tone: 'light',
    palette: {
      surface: '#F1EDE3',
      text: '#302A24',
      muted: '#7A6C5C',
      line: '#302A241F',
      accent: '#A88D60',
    },
    coverArtworkId: 'pompadour',
    artworkIds: ['pompadour', 'pearl-earring', 'straw-hat'],
    layout: 'split',
  },
  {
    id: 'enchanted-garden',
    slug: 'the-enchanted-garden',
    numeral: 'II',
    title: 'The Enchanted Garden',
    subtitle: 'Where something with wings is always about to land',
    statement:
      'Butterfly necklaces and floral pendants, composed as if they had flown out of a Romantic garden.',
    wallText:
      'The Enchanted Garden is the exhibition’s most tender room. Butterfly pendants, floral drops and fairycore-inspired ornaments are laid over Fragonard’s invented parkland, Waterhouse’s wall of roses and a Dutch flower still life that refuses to wilt. The scale is deliberately intimate: these are pieces meant to be worn, photographed close, and remembered. Every composition is an editorial illustration, not a photograph of the piece in wear; the unaltered product photograph accompanies each one.',
    era: '1710 — 1908',
    mood: ['Butterfly', 'Fairycore', 'Botanical', 'Floral'],
    tone: 'light',
    palette: {
      surface: '#E9E7DA',
      text: '#2C3128',
      muted: '#5F6B52',
      line: '#2C31281F',
      accent: '#7E8C64',
    },
    coverArtworkId: 'soul-of-the-rose',
    artworkIds: ['soul-of-the-rose', 'the-swing', 'ruysch-flowers'],
    layout: 'full-bleed',
  },
  {
    id: 'midnight-reverie',
    slug: 'midnight-reverie',
    numeral: 'III',
    title: 'Midnight Reverie',
    subtitle: 'Dark stone, silver filigree, and everything unspoken',
    statement:
      'Gothic-romantic rings and filigree, drawn in the chiaroscuro of a Dutch still life.',
    wallText:
      'Midnight Reverie is the exhibition after the candles have been dimmed. Dark stone-style rings and silver-tone filigree are set against a single source of light — a polished jug, a turned shoulder, a closed door. The palette is deep burgundy and forest green, the mood is Gothic Romance and Dark Academia, and the pacing is deliberately slow. Materials are described as they appear (dark stone-style, silver-tone) until the Etsy listing confirms otherwise.',
    era: 'c. 1655 — 1908',
    mood: ['Gothic', 'Dark Academia', 'Filigree', 'Silver-tone'],
    tone: 'dark',
    palette: {
      surface: '#2B141C',
      text: '#F1EDE3',
      muted: '#C8BEAD',
      line: '#F1EDE326',
      accent: '#C0A277',
    },
    coverArtworkId: 'kalf-silver-jug',
    artworkIds: ['kalf-silver-jug', 'soul-of-the-rose'],
    layout: 'full-bleed',
  },
  {
    id: 'cabinet-of-curiosities',
    slug: 'cabinet-of-curiosities',
    numeral: 'IV',
    title: 'The Cabinet of Curiosities',
    subtitle: 'A private collection of small, glowing things',
    statement:
      'Jewelry treasure jars and decorative boxes, arranged like drawers of an antique collector’s cabinet.',
    wallText:
      'The Cabinet of Curiosities is the house signature: an invitation into a private collection. Ornate jars, decorative boxes and assortment treasures are staged the way a seventeenth-century collector staged shells, coral and silver — dark wood, antique gold, pearls borrowed from a still life. Nothing here pretends to be a mystery box: every treasure is described by what it visibly contains, and each Etsy listing carries the verified details.',
    era: 'Golden Age — present day',
    mood: ['Treasure jars', 'Antique-inspired', 'Assortments', 'Collectible'],
    tone: 'dark',
    palette: {
      surface: '#221F19',
      text: '#F1EDE3',
      muted: '#C8BEAD',
      line: '#F1EDE322',
      accent: '#C6A46A',
    },
    coverArtworkId: 'ruysch-flowers',
    artworkIds: ['ruysch-flowers', 'kalf-silver-jug'],
    layout: 'stacked',
  },
]

export const collectionById = (id: CollectionId): Collection => {
  const found = collections.find((collection) => collection.id === id)
  if (!found) {
    throw new Error(`Unknown collection id: ${id}`)
  }
  return found
}

export const collectionBySlug = (slug: string): Collection | undefined =>
  collections.find((collection) => collection.slug === slug)
