# Product photos (D-029)

Photos of tab 4 and its PDF sheets live in `src/assets/products/<id>.webp` (id of the points
table, cut out on a transparent background, award badges removed, at most 360 px, WebP).
Multi-packs (sets of 3, drink sets) reuse the photo of the single product; the
«fresh & beautiful light / medium / rich» Founder Bonus Sets reuse the skin care set light, medium with toner calm («los 4 pasos») and rich.
Products without a photo show a tile with their name.

How to add one: a PNG/WebP with a transparent or white background, named after the product.
Then run `python3 scripts/reduce-product-images.py <folder>` (crop, remove badges, 360 px, WebP).
Photos with a white background need the background removed first.

## Available (98)

`BAC`, `BAS`, `BAS-BAC`, `BCE`, `BCL`, `BCM`, `BCN`, `BDB`, `BDO`, `BFB`, `BGL`, `BGS`, `BHB`, `BHC`, `BHS`, `BMF`, `BML`, `BMR`, `BP-MEN-BHS`, `BP-MEN-BSA`, `BP1`, `BP1-BGL`, `BP1-BSA`, `BP2`, `BP2-BGL`, `BP2-BSA`, `BP2-BSA-BGL`, `BP3`, `BP3-BGS`, `BP3-BHS`, `BRM`, `BSA`, `BSB`, `BSR`, `BTF`, `BTF-N1`, `BTF-N2`, `BTF-N3`, `BTF-N4`, `BTF-TAN`, `BZO`, `CAV`, `CBH`, `CBI`, `CBI-WPC`, `CCB`, `CDG`, `CFM`, `CFV`, `CIV`, `CMO`, `CMV`, `CSP`, `CSV`, `CUV`, `D-EAT`, `FCW`, `FDO50`, `FEM`, `FHB50`, `FHSR`, `FHSV`, `FHT`, `FLB`, `FLB-P`, `FLB-RW`, `FLB-SPF15`, `FLL`, `FLN`, `FLN-BCN`, `FPEM`, `FPM`, `FSC`, `FSLP`, `FSLP-LE-PS`, `FTB`, `OME-SG`, `RAE`, `RAG`, `RAR`, `RB12`, `RB12-CBH`, `RD12`, `RE12`, `RE12-LE-PS`, `RF12`, `RF12-CAV`, `RI12`, `SBA`, `SEN`, `SPR`, `SPU`, `SSF`, `STF`, `WP1`, `WPA`, `WPB`, `WPC`

## Coverage

Every active Spanish catalog entry has a photo, including multipacks through aliases.
Sport and Supplements use transparent compositions in `src/assets/founder`. Beauty Essentials still needs its own photo.
