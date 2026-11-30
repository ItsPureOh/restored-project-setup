import { commonsFile, commonsPage } from '../lib/utils'
import type { CollectionId } from './collections'

/**
 * PRODUCT DATA
 * ----------------------------------------------------------------------------
 * Purchases are completed on Etsy. Nothing here creates a cart, a checkout or a
 * price that has not been verified: `etsyUrl`, `materials`, `dimensions` and
 * `price` are intentionally nullable. When a field is null the UI says so
 * instead of inventing a value.
 *
 * PRODUCT PHOTOGRAPHS — please read before launch:
 * The plates currently referenced are openly licensed, unaltered photographs of
 * comparable objects from museum open-access collections (MET, Walters,
 * Wikimedia Commons). They stand in for ADORIMMY product photography so that the
 * exhibition can be reviewed with real jewellery rather than stock fantasy
 * imagery. Replace `plate.src` with your own product photographs (see README)
 * and update the credit before publishing.
 */

export interface CompositionSettings {
  x: number
  y: number
  w: number
  rotate: number
  shape: 'frame' | 'circle'
  /** Responsive overrides — the composition is curated twice, never auto-scaled. */
  mobile: { x: number; y: number; w: number; rotate: number }
}

export interface ProductPlate {
  src: string
  alt: string
  credit: string
  sourceUrl: string
  aspect: string
  fit: 'contain' | 'cover'
}

export interface Product {
  id: string
  slug: string
  name: string
  subtitle: string
  category: string
  collectionId: CollectionId
  styleTags: string[]
  intro: string
  description: string
  plate: ProductPlate
  /** Optional transparent cut-out for layered composites. */
  cutout?: { src: string; alt: string } | null
  artworkId: string
  composition: CompositionSettings
  materials?: string | null
  dimensions?: string | null
  price?: string | null
  etsyUrl?: string | null
  featured?: boolean
}

const MET = 'The Metropolitan Museum of Art — open access (public domain).'
const WALTERS = 'The Walters Art Museum — open access (public domain).'

export const products: Product[] = [
  {
    id: 'camee-de-la-reine',
    slug: 'camee-de-la-reine',
    name: 'Camée de la Reine',
    subtitle: 'A carved profile, kept close to the collarbone',
    category: 'Parure — cameo',
    collectionId: 'rococo-muse',
    styleTags: ['Cameo necklace', 'Royalcore', 'Victorian-inspired', 'Gold-tone'],
    intro:
      'A cameo keeps a face the way a locket keeps a memory — worn close, half-told. This one is composed as though it had been lifted from the bodice of a Boucher portrait and set down on the gallery wall.',
    description:
      'An ornate cameo parure — tiara, necklace and brooch — presented as the centrepiece of The Rococo Muse. The reference plate shows carved relief profiles in gold-tone settings, the same silhouette family as the cameo necklaces offered in the shop. The piece you receive is described in full, with confirmed materials and measurements, on its Etsy listing.',
    plate: {
      src: commonsFile('Parure- tiara, necklace, and brooch MET DP158012.jpg', 1200),
      alt: 'Cameo parure: a tiara, a necklace and a brooch with carved profile reliefs in gold-tone settings, photographed on a pale ground.',
      credit: MET,
      sourceUrl: commonsPage('Parure- tiara, necklace, and brooch MET DP158012.jpg'),
      aspect: 'aspect-[3/4]',
      fit: 'cover',
    },
    artworkId: 'pompadour',
    composition: {
      x: 84,
      y: 63,
      w: 40,
      rotate: -3,
      shape: 'frame',
      mobile: { x: 66, y: 74, w: 50, rotate: -2 },
    },
    materials: null,
    dimensions: null,
    price: null,
    etsyUrl: null,
    featured: true,
  },
  {
    id: 'perle-de-la-cour',
    slug: 'perle-de-la-cour',
    name: 'Perle de la Cour',
    subtitle: 'A layered pearl-style choker with a small gold drop',
    category: 'Necklace — pearl-style',
    collectionId: 'rococo-muse',
    styleTags: ['Pearl-style choker', 'Vintage-inspired', 'Cameo necklace', 'Gold-tone'],
    intro:
      'Vermeer painted one pearl and the world has been trying to borrow it ever since. This layered choker answers the painting from the other side of the frame.',
    description:
      'A layered pearl-style choker finished with a decorative pendant. The exhibition stages it against Girl with a Pearl Earring to make the echo explicit; the plate shows the necklace itself, unretouched, so the setting and spacing of the pearls can be examined honestly. Full specification — clasp, length and confirmed materials — appears on the Etsy listing.',
    plate: {
      src: commonsFile("Necklace with Satyr's-head pendants MET DP-12990-006.jpg", 1200),
      alt: 'Layered pearl-style necklace with ornate pendant drops, photographed on a neutral ground.',
      credit: `${MET} Necklace with Satyr’s-head pendants by Carlo Giuliano.`,
      sourceUrl: commonsPage("Necklace with Satyr's-head pendants MET DP-12990-006.jpg"),
      aspect: 'aspect-[3/4]',
      fit: 'cover',
    },
    artworkId: 'pearl-earring',
    composition: {
      x: 52,
      y: 67,
      w: 46,
      rotate: 1.5,
      shape: 'frame',
      mobile: { x: 56, y: 76, w: 54, rotate: 1 },
    },
    materials: null,
    dimensions: null,
    price: null,
    etsyUrl: null,
    featured: true,
  },
  {
    id: 'ruban-de-paille',
    slug: 'ruban-de-paille',
    name: 'Le Ruban de Paille',
    subtitle: 'An ornate ring for the hand that holds the hat',
    category: 'Ring — ornate band',
    collectionId: 'rococo-muse',
    styleTags: ['Antique-inspired', 'Royalcore', 'Ornate ring', 'Vintage-inspired'],
    intro:
      'In Vigée Le Brun’s self-portrait the straw hat is the subject and the hands are the confession. A ring belongs there, quietly doing the work.',
    description:
      'A sculptural band ring with an ornate, engraved surface, introduced in The Rococo Muse as the counterweight to the exhibition’s pearls. The plate is an unaltered photograph of the object; sizing and confirmed materials are stated on the Etsy listing rather than assumed here.',
    plate: {
      src: commonsFile('Finger Ring MET sf17-192-201s1.jpg', 1000),
      alt: 'A gold-tone ornate finger ring with engraved decoration, photographed from above.',
      credit: MET,
      sourceUrl: commonsPage('Finger Ring MET sf17-192-201s1.jpg'),
      aspect: 'aspect-square',
      fit: 'contain',
    },
    artworkId: 'straw-hat',
    composition: {
      x: 27,
      y: 76,
      w: 27,
      rotate: -8,
      shape: 'circle',
      mobile: { x: 34, y: 82, w: 36, rotate: -6 },
    },
    materials: null,
    dimensions: null,
    price: null,
    etsyUrl: null,
  },
  {
    id: 'papillon-dargent',
    slug: 'papillon-dargent',
    name: "Papillon d'Argent",
    subtitle: 'A butterfly pendant suspended on a fine chain',
    category: 'Necklace — butterfly',
    collectionId: 'enchanted-garden',
    styleTags: ['Butterfly necklace', 'Fairycore', 'Floral pendant', 'Art-inspired'],
    intro:
      'Something with wings has landed on the painting and refused to leave. The butterfly was the first piece of jewellery to be imagined as a living thing.',
    description:
      'A butterfly pendant on a fine chain, shown here as the emblem of The Enchanted Garden. The plate records the silhouette, the openwork wings and the proportion of pendant to chain without retouching, so the piece can be judged as an object rather than as a mood. Verified chain length and materials are listed on Etsy.',
    plate: {
      src: commonsFile('Greek - Necklace with Butterfly Pendant - Walters 57386.jpg', 1200),
      alt: 'A gold-tone necklace with an openwork butterfly pendant, photographed flat on a pale ground.',
      credit: WALTERS,
      sourceUrl: commonsPage('Greek - Necklace with Butterfly Pendant - Walters 57386.jpg'),
      aspect: 'aspect-square',
      fit: 'contain',
    },
    artworkId: 'soul-of-the-rose',
    composition: {
      x: 68,
      y: 58,
      w: 38,
      rotate: 2,
      shape: 'frame',
      mobile: { x: 62, y: 72, w: 48, rotate: 2 },
    },
    materials: null,
    dimensions: null,
    price: null,
    etsyUrl: null,
    featured: true,
  },
  {
    id: 'papillon-1973',
    slug: 'papillon-1973',
    name: 'Le Papillon de 1973',
    subtitle: 'A vintage butterfly pendant, made to be worn with a summer dress',
    category: 'Necklace — butterfly',
    collectionId: 'enchanted-garden',
    styleTags: ['Butterfly necklace', 'Vintage-inspired', 'Fairycore', 'Romantic'],
    intro:
      'A pendant from the last century, still slightly surprised to find itself in a Fragonard garden. Some jewellery ages like a photograph; this ages like a memory.',
    description:
      'A butterfly pendant necklace in the romantic style of the 1970s. The plate is a direct, unedited photograph of the piece — patina, chain and clasp included — because the age of an object is part of what it is. This is a vintage-inspired piece, not a documented antique; the Etsy listing carries the verified description.',
    plate: {
      src: commonsFile('SC1973papillion.jpg', 1000),
      alt: 'A vintage-style butterfly pendant necklace with an openwork gold-tone butterfly and fine chain.',
      credit:
        'Photograph by Asarelah, CC BY-SA 4.0, via Wikimedia Commons. Attribution required.',
      sourceUrl: commonsPage('SC1973papillion.jpg'),
      aspect: 'aspect-[4/3]',
      fit: 'cover',
    },
    artworkId: 'the-swing',
    composition: {
      x: 32,
      y: 68,
      w: 40,
      rotate: -2,
      shape: 'frame',
      mobile: { x: 40, y: 78, w: 50, rotate: -1.5 },
    },
    materials: null,
    dimensions: null,
    price: null,
    etsyUrl: null,
  },
  {
    id: 'scarabee-dore',
    slug: 'scarabee-dore',
    name: 'Scarabée Doré',
    subtitle: 'A carnelian scarab set in a plain gold band',
    category: 'Ring — seal stone',
    collectionId: 'enchanted-garden',
    styleTags: ['Antique-inspired', 'Ornate ring', 'Botanical', 'Art-inspired'],
    intro:
      'A scarab is a beetle, a seal, and a small piece of the sun. Placed in a still life it becomes the object the painter arranges everything else around.',
    description:
      'A gold-tone ring set with a plain carnelian scaraboid — the classical seal form that later jewellers never quite stopped quoting. In this exhibition it sits inside a Dutch flower still life, where its warmth answers the petals. The plate is unaltered; ring size and confirmed composition are given on Etsy.',
    plate: {
      src: commonsFile('Gold ring with plain carnelian scaraboid MET DP135914.jpg', 1000),
      alt: 'A gold-tone ring with an oval carnelian scaraboid bezel set in a plain band.',
      credit: MET,
      sourceUrl: commonsPage('Gold ring with plain carnelian scaraboid MET DP135914.jpg'),
      aspect: 'aspect-[4/3]',
      fit: 'cover',
    },
    artworkId: 'ruysch-flowers',
    composition: {
      x: 70,
      y: 71,
      w: 35,
      rotate: 3,
      shape: 'frame',
      mobile: { x: 58, y: 80, w: 46, rotate: 2 },
    },
    materials: null,
    dimensions: null,
    price: null,
    etsyUrl: null,
  },
  {
    id: 'nocturne-sardonyx',
    slug: 'nocturne-sardonyx',
    name: 'Sardonyx Nocturne',
    subtitle: 'A dark stone in a filigree frame',
    category: 'Ring — dark stone',
    collectionId: 'midnight-reverie',
    styleTags: ['Gothic jewelry', 'Dark stone', 'Filigree', 'Dark Academia'],
    intro:
      'Some stones do not reflect light so much as keep it. This ring is the last object in the exhibition to catch the candle.',
    description:
      'A filigree ring set with a dark sard stone — the Gothic counterweight to the exhibition’s pearls. Photographed unaltered against a neutral ground, then staged in chiaroscuro against Willem Kalf. Size, metal and stone composition are recorded on the Etsy listing.',
    plate: {
      src: commonsFile('Ring, filigree with sard MET sf74514214.jpg', 1000),
      alt: 'A filigree ring with a dark oval sard stone, photographed on a neutral ground.',
      credit: MET,
      sourceUrl: commonsPage('Ring, filigree with sard MET sf74514214.jpg'),
      aspect: 'aspect-square',
      fit: 'contain',
    },
    artworkId: 'kalf-silver-jug',
    composition: {
      x: 25,
      y: 73,
      w: 30,
      rotate: -4,
      shape: 'circle',
      mobile: { x: 32, y: 80, w: 40, rotate: -3 },
    },
    materials: null,
    dimensions: null,
    price: null,
    etsyUrl: null,
    featured: true,
  },
  {
    id: 'filigree-nocturne',
    slug: 'filigree-nocturne',
    name: 'Filigree Nocturne',
    subtitle: 'Silver-tone lacework, drawn in metal',
    category: 'Ring — filigree',
    collectionId: 'midnight-reverie',
    styleTags: ['Gothic jewelry', 'Silver-tone', 'Filigree', 'Victorian-inspired'],
    intro:
      'Filigree is drawn rather than built: a line of metal wandering until it becomes ornament. Worn at night it looks like handwriting in the dark.',
    description:
      'A silver-tone filigree ring built from openwork scrolls, presented in Midnight Reverie. The plate is a straight photograph of the object at close range, so the quality of the wirework can be judged without editorial intervention. Confirmed metal and sizing are on Etsy.',
    plate: {
      src: commonsFile('Ring, filigree MET sf74514073.jpg', 1000),
      alt: 'A silver-tone filigree ring of open scrollwork, photographed on a neutral ground.',
      credit: MET,
      sourceUrl: commonsPage('Ring, filigree MET sf74514073.jpg'),
      aspect: 'aspect-[4/3]',
      fit: 'cover',
    },
    artworkId: 'soul-of-the-rose',
    composition: {
      x: 73,
      y: 30,
      w: 30,
      rotate: 6,
      shape: 'frame',
      mobile: { x: 66, y: 26, w: 40, rotate: 4 },
    },
    materials: null,
    dimensions: null,
    price: null,
    etsyUrl: null,
  },
  {
    id: 'rose-quartz-drawer',
    slug: 'rose-quartz-drawer',
    name: 'Rose Quartz Drawer',
    subtitle: 'A pale stone kept in the second drawer',
    category: 'Ring — rose quartz',
    collectionId: 'cabinet-of-curiosities',
    styleTags: ['Treasure jar', 'Antique-inspired', 'Filigree', 'Collectible'],
    intro:
      'The cabinet is opened left to right, and the pale stones are always last. Rose quartz is the colour of a letter read too many times.',
    description:
      'A filigree ring set with a rose quartz cabochon, catalogued as one of the small treasures that fill the Cabinet’s jars and boxes. The plate shows the piece on its own, unaltered, so that the setting can be compared with the still life behind it. Contents of each assortment are listed individually on Etsy — no surprise-box mechanics, no promised contents.',
    plate: {
      src: commonsFile('Ring, filigree with rose quartz MET sf74514216.jpg', 1000),
      alt: 'A filigree ring with a pale pink rose quartz cabochon, photographed on a neutral ground.',
      credit: MET,
      sourceUrl: commonsPage('Ring, filigree with rose quartz MET sf74514216.jpg'),
      aspect: 'aspect-square',
      fit: 'contain',
    },
    artworkId: 'ruysch-flowers',
    composition: {
      x: 66,
      y: 69,
      w: 33,
      rotate: -3,
      shape: 'circle',
      mobile: { x: 60, y: 78, w: 44, rotate: -2 },
    },
    materials: null,
    dimensions: null,
    price: null,
    etsyUrl: null,
    featured: true,
  },
]

export const productBySlug = (slug: string): Product | undefined =>
  products.find((product) => product.slug === slug)

export const productsByCollection = (collectionId: CollectionId): Product[] =>
  products.filter((product) => product.collectionId === collectionId)

export const featuredProducts = (): Product[] => products.filter((p) => p.featured)

export const relatedProducts = (product: Product, limit = 3): Product[] => {
  const sameCollection = products.filter(
    (candidate) => candidate.id !== product.id && candidate.collectionId === product.collectionId,
  )
  const sharedTags = products.filter(
    (candidate) =>
      candidate.id !== product.id &&
      candidate.collectionId !== product.collectionId &&
      candidate.styleTags.some((tag) => product.styleTags.includes(tag)),
  )
  return [...sameCollection, ...sharedTags].slice(0, limit)
}
