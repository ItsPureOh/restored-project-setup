/**
 * THE JEWELRY BOX — configuration
 * ----------------------------------------------------------------------------
 * One normalized, scroll-driven timeline (0 → 1) controls the whole sequence, so
 * opening and closing are the same animation played in opposite directions.
 *
 * Everything visual about the box lives here: geometry, materials, timing and
 * which real product photographs sit inside it. The scene components read from
 * this file and never hard-code a pixel value or a colour.
 *
 * REPLACING THE BOX WITH PHOTOGRAPHY OR A 3D MODEL
 * ------------------------------------------------
 * `assets` is intentionally null. The box is drawn from CSS + inline SVG, so the
 * exhibition ships with no missing images. To swap in artefact photography, drop
 * your files in `public/images/jewelry-box/` and set the paths below — the scene
 * uses the photograph for that layer instead of the drawn one. Any layer left
 * null keeps the drawn version.
 */

export interface BoxGeometry {
  /** Width of the box footprint, px. */
  width: number
  /** Depth of the lid / footprint, px. */
  depth: number
  /** Visual height of the body (used for the front face & feet). */
  height: number
  /** How much of the front face is visible after foreshortening, px. */
  frontVisible: number
  /** Camera tilt in degrees — the top-down bias of the whole object. */
  tilt: number
  /** Perspective used for the lid's hinge rotation, px. */
  lidPerspective: number
  /** Fully open angle, degrees (negative = lid folds backwards). */
  lidOpenAngle: number
  /** Wood rim thickness around the velvet cavity, px. */
  rim: number
  /** Distance from the box edge to the cavity, px. */
  cavityInset: number
}

export interface BoxSettings {
  geometry: BoxGeometry
  /** Height of the scroll track, in vh. */
  scrollVh: number
  /** Scene scale at: closed, mid-sequence, fully open. */
  sceneScale: [number, number, number]
  /** Keyframe positions that map onto `lidAngles`. */
  lidKeyframes: [number, number, number, number]
  /** Lid rotation at each keyframe, degrees. */
  lidAngles: [number, number, number, number]
}

export interface TreasurePlacement {
  slug: string
  /** Position inside the cavity, % of cavity width/height. */
  x: number
  y: number
  /** Width, % of cavity width. */
  w: number
  rotate: number
}

export interface JewelryBoxAssets {
  base: string | null
  lid: string | null
  interior: string | null
  clasp: string | null
  shadow: string | null
}

export const jewelryBoxConfig = {
  eyebrow: 'ADORIMMY — THE PRIVATE COLLECTION',
  headline: 'Every Treasure Has a Story.',
  instruction: 'Scroll to discover',
  skipLabel: 'Skip to the collection',
  revealKicker: 'The Art of Adornment',
  revealLine: 'Treasures from Another Time.',
  /** Painting the box opens into, at the end of the sequence. */
  finaleArtworkId: 'pompadour',

  palette: {
    woodDark: '#241811',
    woodMid: '#3B2A1E',
    woodLight: '#634733',
    woodEdge: '#7A5940',
    velvetDeep: '#260D14',
    velvetMid: '#471F2A',
    velvetLight: '#71333F',
    goldLight: '#EBD9B2',
    goldMid: '#C0A270',
    goldDark: '#8A6F41',
  },

  assets: {
    base: null,
    lid: null,
    interior: null,
    clasp: null,
    shadow: null,
  } as JewelryBoxAssets,

  desktop: {
    geometry: {
      width: 430,
      depth: 300,
      height: 120,
      frontVisible: 56,
      tilt: 11,
      lidPerspective: 1500,
      lidOpenAngle: 111,
      rim: 15,
      cavityInset: 26,
    },
    scrollVh: 300,
    sceneScale: [0.9, 1.0, 1.14],
    lidKeyframes: [0.24, 0.33, 0.45, 0.56],
    lidAngles: [0, -20, -78, -111],
  } as BoxSettings,

  mobile: {
    geometry: {
      width: 252,
      depth: 182,
      height: 80,
      frontVisible: 34,
      tilt: 9,
      lidPerspective: 900,
      lidOpenAngle: 104,
      rim: 9,
      cavityInset: 16,
    },
    scrollVh: 210,
    sceneScale: [0.74, 0.8, 0.88],
    lidKeyframes: [0.24, 0.33, 0.45, 0.56],
    lidAngles: [0, -20, -74, -104],
  } as BoxSettings,

  /**
   * Normalized timeline keyframes. Every component reads these rather than
   * inventing its own numbers, so the sequence stays in sync.
   */
  timing: {
    introOut: [0.06, 0.14, 0.2],
    clasp: [0.1, 0.17, 0.26],
    interiorLight: [0.28, 0.44, 0.64],
    jewelIn: [0.4, 0.53],
    jewelRise: [0.55, 0.78],
    revealText: [0.58, 0.7, 0.86, 0.93],
    sceneOut: [0.74, 0.9],
    artworkIn: [0.7, 0.89],
    veilIn: [0.92, 1],
  },

  treasures: [
    { slug: 'perle-de-la-cour', x: 27, y: 42, w: 40, rotate: -6 },
    { slug: 'papillon-dargent', x: 69, y: 33, w: 31, rotate: 5 },
    { slug: 'rose-quartz-drawer', x: 50, y: 71, w: 23, rotate: -3 },
  ] as TreasurePlacement[],
} as const

export type JewelryBoxConfig = typeof jewelryBoxConfig
