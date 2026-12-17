# Product photos (D-029)

Photos of tab 4 and its PDF sheets live in `src/assets/products/<id>.webp` (id of the points
table, cut out on a transparent background, award badges removed, at most 360 px, WebP).
Multi-packs (sets of 3, drink sets) reuse the photo of the single product; the
«fresh & beautiful light / medium / rich» Founder Bonus Sets reuse the skin care set light, medium with toner calm («los 4 pasos») and rich.
Products without a photo show a tile with their name.

How to add one: a PNG/WebP with a transparent or white background, named after the product.
Then run `python3 scripts/reduce-product-images.py <folder>` (crop, remove badges, 360 px, WebP).
Photos with a white background need the background removed first.

## Available (90)

`BAC`, `BAS`, `BCE`, `BCL`, `BCM`, `BCN`, `BDB`, `BDO`, `BFB`, `BGL`, `BGS`, `BHB`, `BHC`, `BHS`, `BMF`, `BML`, `BMR`, `BP-MEN-BHS`, `BP1`, `BP1-BGL`, `BP2`, `BP2-BGL`, `BP2-BSA`, `BP2-BSA-BGL`, `BP3`, `BP3-BGS`, `BRM`, `BSA`, `BSB`, `BSR`, `BTF`, `BTF-N1`, `BTF-N2`, `BTF-N3`, `BTF-N4`, `BTF-TAN`, `BZO`, `CAV`, `CBH`, `CBI`, `CCB`, `CDG`, `CFM`, `CFV`, `CIV`, `CMO`, `CMV`, `CSP`, `CSV`, `CUV`, `D-EAT`, `FCW`, `FDO50`, `FEM`, `FHB50`, `FHSR`, `FHSV`, `FHT`, `FLB`, `FLB-P`, `FLB-RW`, `FLB-SPF15`, `FLL`, `FLN`, `FPEM`, `FPM`, `FSC`, `FSLP`, `FSLP-LE-PS`, `FTB`, `OME-SG`, `RAE`, `RAG`, `RAR`, `RB12`, `RD12`, `RE12`, `RE12-LE-PS`, `RF12`, `RI12`, `SBA`, `SEN`, `SPR`, `SPU`, `SSF`, `STF`, `WP1`, `WPA`, `WPB`, `WPC`

## Missing (11)

Founder Bonus Sets without a photo: BEAUTY ESSENTIALS, SUPPLEMENTS, Sport.

### Sets (4)

| Id | Product |
|---|---|
| `BP1-BSA` | FRESH skin care set light - alternative serum |
| `BP3-BHS` | FRESH skin care set rich - alternative serum |
| `BP-MEN-BSA` | FRESH skin care set for men - alternative serum |
| `RB12-CBH-FL` | FRESH timeless beauty set |

### FRESH (3)

| Id | Product |
|---|---|
| `BAS-BAC` | FRESH eyeconic duo |
| `FLN-BCN` | FRESH skin perfecting duo |
| `FTLL` | manadental liquid |

### CAPS & BEYOND (2)

| Id | Product |
|---|---|
| `CBI-WPC` | RINGANA happy gut duo |
| `OME-SG-WPA` | RINGANA basic nutrition duo |

### Drinks (2)

| Id | Product |
|---|---|
| `RB12-CBH` | RINGANA inner beauty duo |
| `RF12-CAV` | RINGANA move your way duo |
