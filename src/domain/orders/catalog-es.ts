/**
 * Spanish product catalogue of tab 4: every available SKU of the RINGANA shop ES with its current
 * price in EUR and points, generated from ringana-knowledge-base (D-036) by
 * `scripts/sync-knowledge-base.py` into `catalog-es.data.ts`. Values are copied as they are,
 * promotions included. `id` is the SKU (the match code of the points table). Product names are brand
 * names and are never translated. PF-06, D-027.
 */
import { PRODUCTS_ES } from './catalog-es.data'

export { KNOWLEDGE_BASE_COMMIT, POINTS_TABLE_DATE, PRODUCTS_ES } from './catalog-es.data'

export const PRODUCT_CATEGORIES = ['sets', 'fresh', 'packs', 'caps', 'drinks', 'sport', 'complete', 'samples', 'accessories'] as const
export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number]

export interface Product {
  /** SKU of the RINGANA shop. */
  readonly id: string
  /** Product of the knowledge base (`prd-…`): formats of one product share it and its photo. */
  readonly productId: string
  readonly category: ProductCategory
  readonly name: string
  /** Current price in EUR in the RINGANA shop ES. */
  readonly price: number
  /** Current points (0 for most accessories). */
  readonly points: number
}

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
