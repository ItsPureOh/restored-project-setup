/**
 * ADORIMMY — central brand configuration.
 *
 * Everything a shop owner needs to change lives here (or in src/data/products.ts).
 * Purchases always complete on Etsy: this site never handles carts, accounts or payments.
 */

export interface EtsyConfig {
  /** The public Etsy shopfront. Replace with your real shop URL, e.g. https://www.etsy.com/shop/YourShop */
  shopUrl: string
  /**
   * Set to true once the URL above is your real shopfront.
   * While false, the site labels Etsy buttons as an unconfigured destination
   * instead of pretending a listing exists.
   */
  shopConfigured: boolean
  handle: string
}

export interface SocialConfig {
  instagram: string
  pinterest: string
  instagramHandle: string
  pinterestHandle: string
}

export const brand = {
  name: 'ADORIMMY',
  tagline: 'Art You Can Wear.',
  signature: 'Jewelry Meets Fine Art.',
  statement: 'Where Art Becomes Adornment.',
  openingLabel: 'The Art of Adornment',
  supportingLine:
    'Inspired by forgotten eras, romantic imagination, and the beauty of little treasures.',
  exhibitionLine: 'An Online Exhibition of Wearable Art',
  edition: 'Digital Exhibition — Volume I',
  contactEmail: 'hello@adorimmy.com',
  seoKeywords: [
    'art-inspired jewelry',
    'vintage-inspired jewelry',
    'Victorian jewelry',
    'cameo necklace',
    'royalcore jewelry',
    'fairycore necklace',
    'butterfly necklace',
    'gothic jewelry',
    'pearl-style choker',
    'antique-inspired jewelry',
    'jewelry treasure jars',
  ],
} as const

export const etsy: EtsyConfig = {
  shopUrl: 'https://www.etsy.com/',
  shopConfigured: false,
  handle: 'adorimmy',
}

export const social: SocialConfig = {
  instagram: 'https://www.instagram.com/',
  pinterest: 'https://www.pinterest.com/',
  instagramHandle: '@adorimmy',
  pinterestHandle: '@adorimmy',
}

export interface NavLink {
  label: string
  to: string
}

export const navLinks: NavLink[] = [
  { label: 'Collections', to: '/collections' },
  { label: 'The Gallery', to: '/gallery' },
  { label: 'The Cabinet', to: '/cabinet' },
  { label: 'Our Story', to: '/story' },
]

export const etsyCta = {
  shop: 'Visit Our Etsy Shop',
  shopShort: 'Shop on Etsy',
  listing: 'View on Etsy',
  discover: 'Discover on Etsy',
  find: 'Find This Treasure',
  collect: 'Collect This Piece',
  explore: 'Explore Our Etsy Shop',
} as const
