/**
 * Spanish points table (S-07, «Points table ES», created 15.11.2026): price in EUR and points per
 * product. `id` is the match code without spaces. Product names are brand names and are never
 * translated. Left out: merchandising (0 points) and five lines printed without a product name
 * (BSR-5, R X-2026-1/3/4, ES-FLN-BCN, R D12-D-EAT), and products no longer sold (PO, 2026-12-16):
 * the baby range and the x-mas sets. Added from the PO (2026-12-16, RINGANA shop ES), not yet in the
 * points table: CAPS fem meno and its Set of 3 (`CFM`/`CFM3` are provisional ids). PF-06, D-027.
 */
export const PRODUCT_CATEGORIES = ['sets', 'fresh', 'packs', 'caps', 'drinks', 'sport', 'complete'] as const
export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number]

export interface Product {
  readonly id: string
  readonly category: ProductCategory
  readonly name: string
  /** Price in EUR (points table ES). */
  readonly price: number
  readonly points: number
}

export const POINTS_TABLE_DATE = '2026-11-15'

export const PRODUCTS_ES: readonly Product[] = [
  { id: 'BAC', category: 'fresh', name: 'FRESH eye cream', price: 54.7, points: 30.3 },
  { id: 'BAS', category: 'fresh', name: 'FRESH eye serum', price: 49.7, points: 27.5 },
  { id: 'BAS-BAC', category: 'fresh', name: 'FRESH eyeconic duo', price: 104.4, points: 57.8 },
  { id: 'BCE', category: 'fresh', name: 'FRESH cream light', price: 51.1, points: 28.1 },
  { id: 'BCL', category: 'fresh', name: 'FRESH cream medium', price: 56.2, points: 31.1 },
  { id: 'BCM', category: 'fresh', name: 'FRESH cream rich', price: 62.3, points: 34.9 },
  { id: 'BCN', category: 'fresh', name: 'FRESH overnight face treatment', price: 81.4, points: 46.7 },
  { id: 'BDB', category: 'fresh', name: 'FRESH body wash', price: 20.7, points: 11.5 },
  { id: 'BDO', category: 'fresh', name: 'FRESH deodorant', price: 27.6, points: 14.6 },
  { id: 'BFB', category: 'fresh', name: 'FRESH foot balm', price: 26.1, points: 14.2 },
  { id: 'BGL', category: 'fresh', name: 'FRESH toner calm', price: 26.8, points: 15.2 },
  { id: 'BGS', category: 'fresh', name: 'FRESH toner pure', price: 26.8, points: 15.2 },
  { id: 'BHB', category: 'fresh', name: 'FRESH hand balm', price: 25.3, points: 13.7 },
  { id: 'BHC', category: 'fresh', name: 'FRESH intensive hand cream', price: 28.7, points: 15.5 },
  { id: 'BHS', category: 'fresh', name: 'FRESH hydro serum', price: 59.7, points: 32.8 },
  { id: 'BMF', category: 'fresh', name: 'FRESH moisturiser for men', price: 49.7, points: 29.8 },
  { id: 'BML', category: 'fresh', name: 'FRESH body milk light', price: 37.7, points: 19.8 },
  { id: 'BML-SH', category: 'fresh', name: 'FRESH body milk light shimmer', price: 37.7, points: 19.8 },
  { id: 'BMR', category: 'fresh', name: 'FRESH body milk rich', price: 38.8, points: 21.1 },
  { id: 'BP1', category: 'sets', name: 'FRESH skin care set light', price: 148.2, points: 73.3 },
  { id: 'BP1-BGL', category: 'sets', name: 'FRESH skin care set light - alternative toner', price: 148.2, points: 73.3 },
  { id: 'BP1-BSA', category: 'sets', name: 'FRESH skin care set light - alternative serum', price: 164.2, points: 81.6 },
  { id: 'BP2', category: 'sets', name: 'FRESH skin care set medium', price: 152.8, points: 75.7 },
  { id: 'BP2-BGL', category: 'sets', name: 'FRESH skin care set medium - alternative toner', price: 152.8, points: 75.7 },
  { id: 'BP2-BSA', category: 'sets', name: 'FRESH skin care set medium - alternative serum', price: 168.8, points: 84.0 },
  { id: 'BP2-BSA-BGL', category: 'sets', name: 'FRESH skin care set medium - alternative serum & toner', price: 168.8, points: 84.0 },
  { id: 'BP3', category: 'sets', name: 'FRESH skin care set rich', price: 174.2, points: 87.1 },
  { id: 'BP3-BGS', category: 'sets', name: 'FRESH skin care set rich - alternative toner', price: 174.2, points: 87.1 },
  { id: 'BP3-BHS', category: 'sets', name: 'FRESH skin care set rich - alternative serum', price: 158.3, points: 78.8 },
  { id: 'BP-MEN-BHS', category: 'sets', name: 'FRESH skin care set for men', price: 122.9, points: 62.4 },
  { id: 'BP-MEN-BSA', category: 'sets', name: 'FRESH skin care set for men - alternative serum', price: 138.8, points: 70.6 },
  { id: 'BRM', category: 'fresh', name: 'FRESH cleanser', price: 27.1, points: 14.4 },
  { id: 'BSA', category: 'fresh', name: 'FRESH anti wrinkle serum', price: 77.4, points: 43.0 },
  { id: 'BSB', category: 'fresh', name: 'FRESH sunscreen medium SPF 25', price: 49.9, points: 28.2 },
  { id: 'BSR', category: 'fresh', name: 'FRESH soap', price: 10.9, points: 5.0 },
  { id: 'BSR-LE-LE', category: 'fresh', name: 'FRESH soap lemon & elderberry', price: 11.5, points: 5.0 },
  { id: 'BSR-LE-LE-5', category: 'fresh', name: 'FRESH soap lemon & elderberry, Set of 5', price: 46.0, points: 18.0 },
  { id: 'BSR-LE-MO', category: 'fresh', name: 'FRESH soap mandarine & orange', price: 11.5, points: 5.0 },
  { id: 'BSR-LE-MO-5', category: 'fresh', name: 'FRESH soap mandarine & orange, Set of 5', price: 46.0, points: 18.0 },
  { id: 'BTF', category: 'fresh', name: 'FRESH tinted moisturiser', price: 50.9, points: 28.8 },
  { id: 'BTF-N1', category: 'fresh', name: 'FRESH tinted moisturiser SPF30 N1', price: 50.9, points: 28.8 },
  { id: 'BTF-N2', category: 'fresh', name: 'FRESH tinted moisturiser SPF30 N2', price: 50.9, points: 28.8 },
  { id: 'BTF-N3', category: 'fresh', name: 'FRESH tinted moisturiser SPF30 N3', price: 50.9, points: 28.8 },
  { id: 'BTF-N4', category: 'fresh', name: 'FRESH tinted moisturiser SPF30 N4', price: 50.9, points: 28.8 },
  { id: 'BTF-TAN', category: 'fresh', name: 'FRESH tinted moisturiser tan', price: 50.9, points: 28.8 },
  { id: 'BZO', category: 'fresh', name: 'FRESH tooth oil', price: 15.7, points: 8.9 },
  { id: 'FBO-LE-G', category: 'fresh', name: 'FRESH bath & shower oil zest limited edition', price: 39.6, points: 22.4 },
  { id: 'FCW', category: 'fresh', name: 'FRESH cleansing water', price: 27.1, points: 14.4 },
  { id: 'FDO50', category: 'fresh', name: 'FRESH deodorant pocket', price: 12.6, points: 6.1 },
  { id: 'FEM', category: 'fresh', name: 'FRESH exfoliating mask', price: 39.8, points: 23.7 },
  { id: 'FHB50', category: 'fresh', name: 'FRESH hand balm pocket', price: 11.9, points: 5.9 },
  { id: 'FHSR', category: 'fresh', name: 'FRESH repair shampoo', price: 21.1, points: 12.0 },
  { id: 'FHSV', category: 'fresh', name: 'FRESH volume shampoo', price: 21.1, points: 12.0 },
  { id: 'FHT', category: 'fresh', name: 'FRESH hair treatment', price: 28.6, points: 16.2 },
  { id: 'FLB', category: 'fresh', name: 'FRESH lip balm classic', price: 14.5, points: 8.2 },
  { id: 'FLB-BE', category: 'fresh', name: 'FRESH tinted balm l&c berry', price: 15.3, points: 8.6 },
  { id: 'FLB-GO', category: 'fresh', name: 'FRESH lip balm glazed orange', price: 15.3, points: 8.6 },
  { id: 'FLB-P', category: 'fresh', name: 'FRESH lip balm plump', price: 15.3, points: 8.6 },
  { id: 'FLB-RW', category: 'fresh', name: 'FRESH lip balm l&c rosewood', price: 15.3, points: 8.6 },
  { id: 'FLB-SPF15', category: 'fresh', name: 'FRESH lip balm nude SPF 15', price: 15.3, points: 8.6 },
  { id: 'FLI-BP', category: 'fresh', name: 'FRESH liquid blush poppy', price: 15.6, points: 8.5 },
  { id: 'FLL', category: 'fresh', name: 'FRESH light legs', price: 29.3, points: 17.0 },
  { id: 'FLN', category: 'fresh', name: 'FRESH skin perfection', price: 89.8, points: 52.5 },
  { id: 'FLN-BCN', category: 'fresh', name: 'FRESH skin perfecting duo', price: 171.2, points: 99.2 },
  { id: 'FPEM', category: 'fresh', name: 'FRESH peptide performance mask', price: 44.8, points: 26.4 },
  { id: 'FPM', category: 'fresh', name: 'FRESH purifying mask', price: 37.8, points: 22.3 },
  { id: 'FSC', category: 'fresh', name: 'FRESH scrub face & body', price: 48.7, points: 29.0 },
  { id: 'FSLP', category: 'fresh', name: 'FRESH soap liquid', price: 20.9, points: 11.6 },
  { id: 'FSLP-LE-PS', category: 'fresh', name: 'FRESH soap liquid pumpkin spice', price: 20.9, points: 11.6 },
  { id: 'FTB', category: 'fresh', name: 'FRESH tooth balm', price: 15.7, points: 8.9 },
  { id: 'FTLL', category: 'fresh', name: 'manadental liquid', price: 29.5, points: 16.0 },
  { id: 'FTLL3', category: 'fresh', name: 'manadental liquid, Set of 3', price: 79.7, points: 38.9 },
  { id: 'RAE', category: 'fresh', name: 'FRESH ADDS effect', price: 68.4, points: 40.5 },
  { id: 'RAG', category: 'fresh', name: 'FRESH ADDS glow', price: 49.9, points: 29.6 },
  { id: 'RAR', category: 'fresh', name: 'FRESH ADDS repair', price: 49.9, points: 29.6 },
  { id: 'RB12-CBH-FL', category: 'sets', name: 'FRESH timeless beauty set', price: 196.8, points: 99.5 },
  { id: 'SBA', category: 'fresh', name: 'FRESH after sun & tan booster', price: 34.3, points: 19.2 },
  { id: 'SSF', category: 'fresh', name: 'FRESH sunscreen face SPF 30', price: 33.8, points: 19.5 },
  { id: 'STF', category: 'fresh', name: 'FRESH stay fresh', price: 11.2, points: 5.7 },
  { id: 'WP1', category: 'packs', name: 'FRESH pack ABC', price: 181.0, points: 86.4 },
  { id: 'WP3', category: 'packs', name: 'FRESH pack ABC, Set of 3', price: 515.8, points: 246.3 },
  { id: 'WPA', category: 'packs', name: 'FRESH pack antiox', price: 78.9, points: 39.3 },
  { id: 'WPA3', category: 'packs', name: 'FRESH pack antiox, Set of 3', price: 213.0, points: 95.5 },
  { id: 'WPB', category: 'packs', name: 'FRESH pack balancing', price: 50.6, points: 28.0 },
  { id: 'WPB3', category: 'packs', name: 'PACK balancing, Set of 3', price: 136.6, points: 68.0 },
  { id: 'WPC', category: 'packs', name: 'FRESH pack cleansing', price: 71.6, points: 39.4 },
  { id: 'WPC3', category: 'packs', name: 'FRESH pack cleansing, Set of 3', price: 193.3, points: 95.7 },
  { id: 'CAV', category: 'caps', name: 'CAPS move', price: 46.2, points: 23.9 },
  { id: 'CAV3', category: 'caps', name: 'CAPS move, Set of 3', price: 124.7, points: 58.1 },
  { id: 'CBH', category: 'caps', name: 'CAPS beauty&hair', price: 59.7, points: 32.6 },
  { id: 'CBH3', category: 'caps', name: 'CAPS beauty&hair, Set of 3', price: 161.2, points: 79.2 },
  { id: 'CBI', category: 'caps', name: 'BEYOND biotic', price: 79.5, points: 43.7 },
  { id: 'CBI3', category: 'caps', name: 'BEYOND biotic, Set of 3', price: 214.7, points: 106.3 },
  { id: 'CBI-WPC', category: 'caps', name: 'RINGANA happy gut duo', price: 151.1, points: 83.1 },
  { id: 'CCB', category: 'caps', name: 'CAPS cerebro', price: 56.5, points: 30.6 },
  { id: 'CCB3', category: 'caps', name: 'CAPS cerebro, Set of 3', price: 152.6, points: 74.4 },
  { id: 'CDG', category: 'caps', name: 'CAPS d-gest', price: 51.8, points: 28.5 },
  { id: 'CDG3', category: 'caps', name: 'CAPS d-gest, Set of 3', price: 139.9, points: 69.3 },
  { id: 'CFV', category: 'caps', name: 'CAPS fem', price: 56.7, points: 30.6 },
  { id: 'CFV3', category: 'caps', name: 'CAPS fem, Set of 3', price: 153.1, points: 74.4 },
  { id: 'CFM', category: 'caps', name: 'CAPS fem meno', price: 61.7, points: 32.9 },
  { id: 'CFM3', category: 'caps', name: 'CAPS fem meno, Set of 3', price: 166.6, points: 79.9 },
  { id: 'CIV', category: 'caps', name: 'CAPS immu', price: 56.7, points: 30.6 },
  { id: 'CIV3', category: 'caps', name: 'CAPS immu, Set of 3', price: 153.1, points: 74.4 },
  { id: 'CMO', category: 'caps', name: 'CAPS moodoo', price: 59.2, points: 33.1 },
  { id: 'CMO3', category: 'caps', name: 'CAPS moodoo, Set of 3', price: 159.8, points: 80.4 },
  { id: 'CMV', category: 'caps', name: 'CAPS mascu', price: 59.2, points: 32.6 },
  { id: 'CMV3', category: 'caps', name: 'CAPS mascu, Set of 3', price: 159.8, points: 79.2 },
  { id: 'CSP', category: 'caps', name: 'BEYOND spermidine', price: 89.5, points: 49.2 },
  { id: 'CSP3', category: 'caps', name: 'BEYOND spermidine, Set of 3', price: 241.7, points: 119.6 },
  { id: 'CSV', category: 'caps', name: 'CAPS protect', price: 65.1, points: 36.8 },
  { id: 'CSV3', category: 'caps', name: 'CAPS protect, Set of 3', price: 175.8, points: 89.4 },
  { id: 'CUV', category: 'caps', name: 'CAPS hydro', price: 42.2, points: 22.8 },
  { id: 'CUV3', category: 'caps', name: 'CAPS hydro, Set of 3', price: 113.9, points: 55.4 },
  { id: 'OME-SG', category: 'caps', name: 'BEYOND omega', price: 58.9, points: 32.5 },
  { id: 'OME-SG3', category: 'caps', name: 'BEYOND omega, Set of 3', price: 159.0, points: 79.0 },
  { id: 'OME-SG-WPA', category: 'caps', name: 'RINGANA basic nutrition duo', price: 137.8, points: 71.8 },
  { id: 'RB12', category: 'drinks', name: 'RINGANAbty', price: 69.4, points: 37.9 },
  { id: 'RB12-CBH', category: 'drinks', name: 'RINGANA inner beauty duo', price: 129.1, points: 70.5 },
  { id: 'RB24', category: 'drinks', name: 'RINGANAbty (Set)', price: 124.9, points: 64.8 },
  { id: 'RD12', category: 'drinks', name: 'RINGANAdea', price: 62.4, points: 34.3 },
  { id: 'RD24', category: 'drinks', name: 'RINGANAdea (Set)', price: 112.3, points: 58.7 },
  { id: 'RE12', category: 'drinks', name: 'RINGANAchi', price: 50.9, points: 27.0 },
  { id: 'RE12-LE-PS', category: 'drinks', name: 'RINGANAchi pumpkin spice', price: 50.9, points: 27.0 },
  { id: 'RE24', category: 'drinks', name: 'RINGANAchi (Set)', price: 91.6, points: 46.2 },
  { id: 'RE24-LE-PS', category: 'drinks', name: 'RINGANAchi pumpkin spice (Set)', price: 91.6, points: 46.2 },
  { id: 'RF12', category: 'drinks', name: 'RINGANAflx', price: 59.4, points: 31.1 },
  { id: 'RF12-CAV', category: 'drinks', name: 'RINGANA move your way duo', price: 105.6, points: 55.0 },
  { id: 'RF24', category: 'drinks', name: 'RINGANAflx (Set)', price: 91.6, points: 46.2 },
  { id: 'RI12', category: 'drinks', name: 'RINGANAisi', price: 56.8, points: 32.0 },
  { id: 'RI24', category: 'drinks', name: 'RINGANAisi (Set)', price: 102.2, points: 54.7 },
  { id: 'SEN', category: 'sport', name: 'SPORT endurance', price: 48.4, points: 26.5 },
  { id: 'SEN3', category: 'sport', name: 'SPORT endurance, Set of 3', price: 130.7, points: 64.4 },
  { id: 'SPR', category: 'sport', name: 'SPORT protein', price: 53.1, points: 29.0 },
  { id: 'SPR3', category: 'sport', name: 'SPORT protein, Set of 3', price: 143.4, points: 70.5 },
  { id: 'SPU', category: 'sport', name: 'SPORT push', price: 53.2, points: 29.1 },
  { id: 'SPU3', category: 'sport', name: 'SPORT push, Set of 3', price: 143.6, points: 70.7 },
  { id: 'D-EAT', category: 'complete', name: 'RINGANA COMPLETE d-eat', price: 67.3, points: 36.0 },
  { id: 'D-EAT3', category: 'complete', name: 'RINGANA COMPLETE d-eat, Set of 3', price: 181.7, points: 87.5 },
]

const BY_ID = new Map(PRODUCTS_ES.map((product) => [product.id, product]))

export function findProduct(id: string): Product | undefined {
  return BY_ID.get(id)
}

/**
 * «Los 4 pasos» (cleanser, toner, serum, cream): the team estimates with the medium set with the
 * alternative toner (PO, 2026-12-14). Quick-add presets of the order list.
 */
export const FOUR_STEPS_ID = 'BP2-BGL'
export const CAPS_MOVE_ID = 'CAV'
