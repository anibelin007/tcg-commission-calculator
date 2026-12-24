# Product photos (D-029, D-036)

Photos of tab 4 and its PDF sheets come from `ringana-knowledge-base` (S-21). There is one photo
per product of the knowledge base, in `src/assets/products/<productId>.webp` (e.g.
`prd-fresh-eye-serum.webp`). It is the first gallery image, cut out on a transparent background,
with award badges removed, at most 360 px, WebP. All formats of one product (sets of 3, drink sets,
samples) share it. Products without a photo show a tile with their name.

## Updating

Photos are never added by hand. Update the knowledge base, then run:

```bash
npm run sync:kb -- ../ringana-knowledge-base
```

The sync regenerates only the photos whose source image changed (`src/assets/products/sources.json`
records the source of each one) and deletes the photos of products that are gone. It needs Python
3 with Pillow, NumPy and SciPy.

How a photo is cut:

- **Bundles** (skin care sets, duos, packs ABC, sample sets) keep every piece.
- **Drinks** keep the bottle beside the box.
- **Everything else** keeps the biggest piece and whatever lies inside it. Stickers and badges that
  stand apart are removed.

## Coverage

Every product of the catalogue has a photo; `src/features/orders/product-images.test.ts` fails if
one is missing. The six Founder Bonus Sets keep their own compositions in
`src/assets/founder/<id>.webp` (they are not products of the knowledge base).
