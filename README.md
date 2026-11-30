# ADORIMMY — An Online Exhibition of Wearable Art

A brand showcase for an art-inspired jewellery boutique. Classical European painting
meets real product photography; every purchase completes on Etsy. There is no cart, no
checkout, no account system, and no database.

Built with **React + TypeScript + Vite + Tailwind CSS + React Router + Framer Motion**.

---

## 1. Quick start

```bash
npm install
npm run dev      # local exhibition
npm run build    # production bundle
npm run preview  # preview the built bundle
```

---

## 2. Where everything lives

```
index.html                      Fonts, meta, Open Graph defaults
src/
  App.tsx                       Route table (7 pages + 404)
  index.css                     Design tokens, paper grain, editorial utilities
  data/
    brand.ts                    Brand identity, Etsy config, social, nav, CTA wording
    artworks.ts                 PAINTING SOURCE & RIGHTS MANIFEST
    collections.ts              The four exhibitions (palette, wall text, layout)
    products.ts                 Product data + per-piece composition settings
  components/
    jewelryBox/                 The scroll-driven box sequence (see section 14)
    EditorialHero.tsx           Homepage cover
    ArtworkJewelryComposition.tsx  The painting + jewellery composite engine
    ExhibitionSection.tsx       One numbered exhibition block
    GalleryArtwork.tsx          Interactive plate (painting/composition/piece + hotspot)
    MuseumCaption.tsx           Artwork labels
    ProductShowcase.tsx         Product hero + honest specification block
    ArtworkComparison.tsx       Diptych: painting beside unaltered photograph
    EtsyLink.tsx                The only purchase pathway
    CollectionNavigation.tsx    Previous / next exhibition
    FrameImage.tsx              Framed plate with an on-brand failure state
    Reveal.tsx                  Scroll reveal + gold rule
    Seo.tsx / ScrollToTop.tsx / Layout.tsx / SiteHeader.tsx / SiteFooter.tsx
  pages/                        Home, Collections, Collection, Gallery, Treasure,
                                Cabinet, Story, NotFound
public/
  favicon.svg
  images/
    artworks/                   (empty — add local painting files here if preferred)
    products/                   (empty — add your product photography here)
    cutouts/                    (empty — add transparent PNG/WebP jewellery cutouts)
    editorials/                 (empty — add ready-made editorial composites)
    jewelry-box/                optional photo layers for the box (see section 14)
```

---

## 3. Replace the artwork images

1. Open `src/data/artworks.ts`.
2. Each entry is one painting. Update `title`, `artist`, `date`, `medium`, `holder`,
   **`sourceUrl`** and **`rights`** — the manifest is the audit trail for every image.
3. Point `image` at your file:

   **Remote (current default)** — any public-domain file on Wikimedia Commons:

   ```ts
   image: commonsFile('1665 Girl with a Pearl Earring.jpg', 1400)
   ```

   **Local** — drop the file in `public/images/artworks/` and use a root path:

   ```ts
   image: '/images/artworks/pearl-earring.webp'
   ```

4. If you introduce a new artwork `id`, reference it from `collections.ts`
   (`coverArtworkId`, `artworkIds`) and/or `products.ts` (`artworkId`).

> Only use public-domain or appropriately licensed reproductions. Do not assume an image
> found online is free for commercial use. Record the licence in `rights`.

---

## 4. Add jewellery photographs

1. Put files in `public/images/products/` — prefer WebP or AVIF, ~1200–1600px on the
   long edge, and keep file names lowercase and hyphenated.
2. In `src/data/products.ts`, set the `plate` object of the piece:

   ```ts
   plate: {
     src: '/images/products/cameo-necklace.webp',
     alt: 'Gold-tone cameo necklace on a pale background',
     credit: 'Photograph: ADORIMMY',
     sourceUrl: 'https://www.etsy.com/listing/…',
     aspect: 'aspect-[3/4]',
     fit: 'contain',   // 'contain' keeps the whole piece visible
   }
   ```

3. `fit: 'contain'` on a square or 4:3 frame is the safest way to show a whole piece
   without cropping. `fit: 'cover'` is better for tightly cropped detail shots.

**Important:** the plates shipped in this repository are openly licensed museum
photographs standing in for ADORIMMY product photography, so the exhibition can be reviewed
with real objects rather than stock fantasy imagery. Replace them with your own photographs
and update `plate.credit` before publishing.

---

## 5. Add transparent jewellery cut-outs

`products[].cutout` is reserved for a transparent PNG/WebP overlay:

```ts
cutout: { src: '/images/cutouts/cameo-necklace.webp', alt: 'Cameo necklace, cut out' }
```

The composition engine intentionally renders the framed product photograph rather than
faking a "worn" render. If you want a true cut-out composition:

1. Add the transparent file to `public/images/cutouts/`.
2. Set `cutout` on the product.
3. Swap the framed plate inside `ArtworkJewelryComposition.tsx` for the cut-out image
   (`fit="contain"`, no border/background) — the positioning props already work for it.

Never composite unrelated stock jewellery over a painting: the piece must remain the real,
recognisable object.

---

## 6. Adjust a composition (position, scale, rotation)

Every product carries two hand-curated placements — one for desktop, one for mobile.
Nothing is auto-placed.

```ts
composition: {
  x: 52,        // horizontal centre, % of the painting's width
  y: 67,        // vertical centre, % of the painting's height
  w: 46,        // overlay width, % of the painting's width
  rotate: 1.5,  // degrees
  shape: 'frame', // 'frame' (rectangle/plate) or 'circle' (round vignette)
  mobile: { x: 56, y: 76, w: 54, rotate: 1 },
}
```

Tips:
- `x: 6` or `x: 94` pushes the piece past the painting's edge — the "escaped the frame" effect.
- Rings read better as `shape: 'circle'` and `w: 26–35`.
- Necklaces sit around `y: 60–70` to land at the collarbone area of a portrait.
- Always re-check the mobile numbers on a narrow viewport.

---

## 7. Add a new collection (exhibition)

1. Add an object to `collections[]` in `src/data/collections.ts`:
   `id`, `slug`, `numeral`, `title`, `subtitle`, `statement`, `wallText`, `era`, `mood`,
   `tone`, `palette`, `coverArtworkId`, `artworkIds`, `layout`.
2. Add `numeral` to the `CollectionId` union type at the top of the same file, and extend
   `ROMAN` in `src/lib/utils.ts` if you go past X.
3. Assign products to it via `collectionId` in `products.ts`.
4. The navigation, footer, index and previous/next links update automatically.
   A 5th room will need its numeral added to the `Exhibitions I — IV` copy in
   `EditorialHero.tsx` and `CollectionsPage.tsx`.

---

## 8. Configure Etsy (shop + listings)

**Shop:** `src/data/brand.ts`

```ts
export const etsy: EtsyConfig = {
  shopUrl: 'https://www.etsy.com/shop/YourShop',
  shopConfigured: true,   // ← set true once the URL is real
  handle: 'your-shop',
}
```

**Listings:** `src/data/products.ts` — one URL per piece:

```ts
etsyUrl: 'https://www.etsy.com/listing/123456789/cameo-necklace'
```

Behaviour:
- A configured listing URL opens that exact listing in a new tab.
- Otherwise the visitor is sent to the shopfront.
- If `shopConfigured` is `false`, CTAs render as an inert label that says the link is not
  configured — the site never produces a broken or misleading purchase link.

All CTAs use `EtsyLink`. Never hard-code an Etsy URL in a component.

---

## 9. Update brand information

`src/data/brand.ts` holds the name, tagline, statements, contact email, SEO keywords, social
links, nav items and CTA wording (`etsyCta`). The footer also reads from
`src/data/collections.ts`.

Fonts are loaded in `index.html` (Cormorant Garamond, Bodoni Moda, Jost) and mapped in
`tailwind.config.js`. Colours live in the same Tailwind config and in the CSS variables at
the top of `src/index.css`.

---

## 10. Accessibility & motion

- Skip-to-content link, landmark elements, and labelled navigation.
- Gallery hotspots and drawer reveals are real buttons with `aria-expanded` /
  `aria-controls`; nothing requires hover. `Escape` closes the gallery hotspot.
- Visible focus rings in antique gold on every interactive element.
- `prefers-reduced-motion` disables parallax, reveals and smooth scrolling.
- Images carry descriptive alt text; decorative layers are `aria-hidden`.
- Display-mode switches use `aria-pressed` on a labelled button group.
- Text/background pairs target WCAG AA (ink `#302A24` on ivory `#F1EDE3`; ivory on
  `#221F19`, `#2B141C`, `#353C32`).

---

## 11. SEO & sharing

`Seo.tsx` sets title, description, canonical and Open Graph/Twitter tags per route, so
every collection and product URL is individually shareable. Update the default OG image in
`index.html`. Collection and product pages pass their own `og:image`.

Keywords are written into natural prose — no keyword stuffing, no hidden text.

---

## 12. Deploy

The site is a static SPA and needs no server, API, auth or database.

**Netlify**
```
Build command: npm run build
Publish directory: dist
```
Add `public/_redirects` containing `/*  /index.html  200` (Vite copies it to `dist`).

**Vercel** — framework preset “Vite”, output `dist`; add a rewrite of `/(.*)` to
`/index.html`.

**GitHub Pages** — build, then publish `dist`; add a `404.html` copy of `index.html`, or
switch `BrowserRouter` to `HashRouter` in `src/main.tsx`.

---

## 13. Creative rules this build follows

- No cart, checkout, payment, account, reviews or scarcity mechanics.
- Editorial composites are always labelled as illustrations; the unaltered photograph is
  always shown separately.
- Materials, dimensions and prices say “confirmed on the Etsy listing” until verified.
- Vintage-inspired pieces are never described as historical antiques.
- Paintings are public domain, with source and rights recorded per work.

---

## 14. The jewelry box sequence (homepage)

The homepage opens with a scroll-driven antique jewelry box: closed → clasp → lid → the
pieces inside → the painting the box contains. Scrolling back up plays it in reverse.

**One timeline, no hijacking.** `JewelryBoxExperience.tsx` maps the section's scroll
progress (`useScroll` + `useScroll({ offset: ['start start','end end'] })`) to a single
normalized value, 0 → 1, lightly sprung so fast scrolling stays smooth. Every layer reads
from that one value, which is why opening and closing can never fall out of sync and why
the sequence is reversible at any speed. Nothing captures the wheel; the track is a tall
section with a `sticky` frame inside it, so the browser scrolls normally.

**Files**

```
src/data/jewelryBox.ts                  all geometry, timing, materials, treasures
src/components/jewelryBox/
  JewelryBoxExperience.tsx              sticky track, timeline, skip link, progress rule
  JewelryBoxScene.tsx                   object + contact shadow + camera move
  JewelryBoxLid.tsx                     two-faced lid on a real hinge axis + clasp
  JewelryBoxInterior.tsx                carcass, velvet cavity, hinges, front face
  JewelryReveal.tsx                     one treasure rising out of the velvet
  ScrollNarrative.tsx                   the two typographic movements
  ArtworkTransition.tsx                 painting grows out of the box, then hands off
```

**Timeline** (`jewelryBoxConfig.timing`, values are 0 → 1 of the scroll track):

| Key | Window | What it drives |
| --- | --- | --- |
| `introOut` | 0.06 → 0.20 | "Every Treasure Has a Story." fades up and away |
| `clasp` | 0.10 → 0.26 | specular sweep across the clasp, plate releasing |
| `interiorLight` | 0.28 → 0.64 | daylight filling the velvet |
| `jewelIn` | 0.40 → 0.53 | pieces becoming visible in the box |
| `jewelRise` | 0.55 → 0.78 | pieces lifting into editorial positions |
| `revealText` | 0.58 → 0.93 | "The Art of Adornment" / "Treasures from Another Time." |
| `sceneOut` | 0.74 → 0.90 | the box dissolving |
| `artworkIn` | 0.70 → 0.89 | the painting scaling up to full bleed |
| `veilIn` | 0.92 → 1.00 | parchment veil closing, handing off to the hero |

The lid itself is keyframed in `desktop.lidKeyframes` / `desktop.lidAngles` — currently
0° → −20° → −78° → −111°, which reads as a weighted swing rather than a constant rotation.

**Change the length of the sequence:** `desktop.scrollVh` (default 300) and
`mobile.scrollVh` (default 210). Shorter feels brisker; longer gives the lid more room.

**Tune the object:** everything lives in `desktop.geometry` / `mobile.geometry` —
`width`, `depth`, `height`, `frontVisible`, `tilt` (camera angle), `lidPerspective`,
`lidOpenAngle`, `rim`, `cavityInset`. `sceneScale` controls the slow camera push-in.

**Change which pieces appear inside:** reorder `treasures` — each entry is a product
`slug` plus its position in the cavity (`x`, `y`, `w` as percentages, `rotate` in degrees).
Only real products from `src/data/products.ts` can be used, so nothing is invented.

### Replacing the box with photography or a 3D model

The box is drawn with CSS gradients and inline SVG so the site ships with no missing
images. To use artefact photography instead:

1. Drop your files in `public/images/jewelry-box/` (`box-base.webp`, `box-lid.webp`,
   `box-interior.webp`, `clasp.webp`, `shadow.webp`).
2. Set the matching paths in `jewelryBoxConfig.assets`:

   ```ts
   assets: { base: '/images/jewelry-box/box-base.webp', lid: '/images/jewelry-box/box-lid.webp', … }
   ```

Any layer left `null` keeps the drawn version, so you can replace one surface at a time.
For a real 3D model, keep the timeline and swap the contents of `JewelryBoxScene.tsx` for a
React Three Fiber canvas driven by the same `progress` value — the rest of the sequence,
the copy, the timing and the hand-off to the hero all keep working.

### Accessibility of the sequence

- `prefers-reduced-motion` renders a static, already-open box with the discovery copy and a
  direct link to the exhibition — no scroll track, no motion.
- A discreet **Skip to the collection** link is always visible in the sticky frame and jumps
  to `#exhibition` on the hero.
- Both text movements stay in the DOM (opacity only), so copy is selectable and reachable
  for assistive technology.
- The illustration layers are `aria-hidden`; the only headings are real headings.
- Nothing in the sequence blocks navigation, Etsy links or product pages.

### Performance

Only `transform` and `opacity` animate (`will-change` set on the lid and the treasures);
there is no layout thrash, no WebGL, no video, and no preloading of a heavy sequence. The
painting for the final transition is the only image fetched by the sequence, and it is
lazy-loaded.

---

## 15. Image credits (shipped defaults)

Paintings — public domain, via Wikimedia Commons (see `src/data/artworks.ts` for exact
file records): Vermeer, *Girl with a Pearl Earring*; Boucher, *Madame de Pompadour*;
Fragonard, *The Swing*; Vigée Le Brun, *Self-Portrait in a Straw Hat*; Waterhouse,
*The Soul of the Rose*; Ruysch, *Flower Still Life*; Kalf, *Still Life with a Silver Jug
and a Porcelain Bowl*.

Object plates (placeholders for product photography) — The Metropolitan Museum of Art
(open access, public domain); The Walters Art Museum (open access, public domain);
one photograph by Asarelah, CC BY-SA 4.0, via Wikimedia Commons (attribution required —
see `plate.credit`).
