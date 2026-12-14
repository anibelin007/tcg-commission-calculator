# Product photos (D-029)

Photos of tab 4 and its PDF sheets live in `src/assets/products/<id>.webp` (id of the points
table, cut out on a transparent background, award badges removed, at most 360 px, WebP).
Multi-packs (sets of 3 and 5, drink sets) reuse the photo of the single product; the
«fresh & beautiful light / rich» Founder Bonus Sets reuse the skin care set light / rich.
Products without a photo show a tile with their name.

How to add one: a PNG/WebP with a transparent or white background, named after the product.
Then run `python3 scripts/reduce-product-images.py <folder>` (crop, remove badges, 360 px, WebP).
Photos with a white background need the background removed first.

## Available (21)

`BAC`, `BCL`, `BDB`, `BFB`, `BGL`, `BHB`, `BHC`, `BML`, `BP1`, `BP3`, `BRM`, `CDG`, `FEM`, `FHT`, `FLB-P`, `FPEM`, `FPM`, `FSLP`, `FSLP-LE-PS`, `RAE`, `STF`

## Missing (94)

**Priority** (most used in simulations): `BCE` FRESH cream light, `BCM` FRESH cream rich, `BGS` FRESH toner pure, `BHS` FRESH hydro serum, `BP1-BGL` FRESH skin care set light - alternative toner, `BP2` FRESH skin care set medium, `BP2-BGL` FRESH skin care set medium - alternative toner, `BP3-BGS` FRESH skin care set rich - alternative toner, `BSA` FRESH anti wrinkle serum, `CAV` CAPS move, `RB12` RINGANAbty, `RD12` RINGANAdea, `RE12` RINGANAchi, `RF12` RINGANAflx, `RI12` RINGANAisi.

Photo received but product missing from the points table: «CAPS fem meno» (not the same as `CFV` CAPS fem); waiting for its price and points.

Founder Bonus Sets without a photo: fresh & beautiful medium, BEAUTY ESSENTIALS, SUPPLEMENTS, Sport.

### Sets (16)

| Id | Product |
|---|---|
| `BP1-BGL` | FRESH skin care set light - alternative toner |
| `BP1-BSA` | FRESH skin care set light - alternative serum |
| `BP2` | FRESH skin care set medium |
| `BP2-BGL` | FRESH skin care set medium - alternative toner |
| `BP2-BSA` | FRESH skin care set medium - alternative serum |
| `BP2-BSA-BGL` | FRESH skin care set medium - alternative serum & toner |
| `BP3-BGS` | FRESH skin care set rich - alternative toner |
| `BP3-BHS` | FRESH skin care set rich - alternative serum |
| `BP-MEN-BHS` | FRESH skin care set for men |
| `BP-MEN-BSA` | FRESH skin care set for men - alternative serum |
| `HAIRCARE-SE` | FRESH hair care x-mas set |
| `RB12-CBH-FL` | FRESH timeless beauty set |
| `RMABR-FEM` | FRESH brush on x-mas set - exfoliating |
| `RMABR-FPEM` | FRESH brush on x-mas set - peptide performance |
| `RMABR-FPM` | FRESH brush on x-mas set - purifying |
| `RX-2026-2` | FRESH kiss & care x-mas set |

### FRESH (45)

| Id | Product |
|---|---|
| `BAS` | FRESH eye serum |
| `BAS-BAC` | FRESH eyeconic duo |
| `BCE` | FRESH cream light |
| `BCM` | FRESH cream rich |
| `BCN` | FRESH overnight face treatment |
| `BDO` | FRESH deodorant |
| `BGS` | FRESH toner pure |
| `BHS` | FRESH hydro serum |
| `BMF` | FRESH moisturiser for men |
| `BML-SH` | FRESH body milk light shimmer |
| `BMR` | FRESH body milk rich |
| `BSA` | FRESH anti wrinkle serum |
| `BSB` | FRESH sunscreen medium SPF 25 |
| `BSR` | FRESH soap |
| `BSR-LE-LE` | FRESH soap lemon & elderberry |
| `BSR-LE-MO` | FRESH soap mandarine & orange |
| `BTF` | FRESH tinted moisturiser |
| `BTF-N1` | FRESH tinted moisturiser SPF30 N1 |
| `BTF-N2` | FRESH tinted moisturiser SPF30 N2 |
| `BTF-N3` | FRESH tinted moisturiser SPF30 N3 |
| `BTF-N4` | FRESH tinted moisturiser SPF30 N4 |
| `BTF-TAN` | FRESH tinted moisturiser tan |
| `BZO` | FRESH tooth oil |
| `FBO-LE-G` | FRESH bath & shower oil zest limited edition |
| `FCW` | FRESH cleansing water |
| `FDO50` | FRESH deodorant pocket |
| `FHB50` | FRESH hand balm pocket |
| `FHSR` | FRESH repair shampoo |
| `FHSV` | FRESH volume shampoo |
| `FLB` | FRESH lip balm classic |
| `FLB-BE` | FRESH tinted balm l&c berry |
| `FLB-GO` | FRESH lip balm glazed orange |
| `FLB-RW` | FRESH lip balm l&c rosewood |
| `FLB-SPF15` | FRESH lip balm nude SPF 15 |
| `FLI-BP` | FRESH liquid blush poppy |
| `FLL` | FRESH light legs |
| `FLN` | FRESH skin perfection |
| `FLN-BCN` | FRESH skin perfecting duo |
| `FSC` | FRESH scrub face & body |
| `FTB` | FRESH tooth balm |
| `FTLL` | manadental liquid |
| `RAG` | FRESH ADDS glow |
| `RAR` | FRESH ADDS repair |
| `SBA` | FRESH after sun & tan booster |
| `SSF` | FRESH sunscreen face SPF 30 |

### Packs (4)

| Id | Product |
|---|---|
| `WP1` | FRESH pack ABC |
| `WPA` | FRESH pack antiox |
| `WPB` | FRESH pack balancing |
| `WPC` | FRESH pack cleansing |

### CAPS & BEYOND (13)

| Id | Product |
|---|---|
| `CAV` | CAPS move |
| `CBH` | CAPS beauty&hair |
| `CBI` | BEYOND biotic |
| `CBI-WPC` | RINGANA happy gut duo |
| `CCB` | CAPS cerebro |
| `CFV` | CAPS fem |
| `CIV` | CAPS immu |
| `CMO` | CAPS moodoo |
| `CMV` | CAPS mascu |
| `CSP` | BEYOND spermidine |
| `CSV` | CAPS protect |
| `CUV` | CAPS hydro |
| `OME-SG` | BEYOND omega |
| `OME-SG-WPA` | RINGANA basic nutrition duo |

### Drinks (8)

| Id | Product |
|---|---|
| `RB12` | RINGANAbty |
| `RB12-CBH` | RINGANA inner beauty duo |
| `RD12` | RINGANAdea |
| `RE12` | RINGANAchi |
| `RE12-LE-PS` | RINGANAchi pumpkin spice |
| `RF12` | RINGANAflx |
| `RF12-CAV` | RINGANA move your way duo |
| `RI12` | RINGANAisi |

### SPORT (3)

| Id | Product |
|---|---|
| `SEN` | SPORT endurance |
| `SPR` | SPORT protein |
| `SPU` | SPORT push |

### COMPLETE (1)

| Id | Product |
|---|---|
| `D-EAT` | RINGANA COMPLETE d-eat |

### Baby (3)

| Id | Product |
|---|---|
| `RBC` | FRESH baby cream |
| `RBDC` | FRESH baby bum cream |
| `RBW` | FRESH baby body & hair wash |
