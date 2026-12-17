import { PARTNER_LEVELS, findProduct, type OrderLine, type PartnerLevel } from '../domain/orders'

/** Tab 4 «Simular con pedidos» (D-027). Kept in `sessionStorage` like the other tabs (D-007). */
export const ORDERS_STORAGE_KEY = 'tcg-commission-calculator/orders/v1'

export const ORDER_MODES = ['prospect', 'month'] as const
export type OrderMode = (typeof ORDER_MODES)[number]

export interface OrderLineDraft {
  readonly id: string
  readonly productId: string
  /** Typed quantity; '' counts as 0. */
  readonly quantity: string
}

export interface PartnerDraft {
  readonly id: string
  readonly level: PartnerLevel
}

export interface OrdersData {
  readonly mode: OrderMode
  readonly modality: 'basic' | 'businessBooster'
  /** '' = no Founder Bonus Set. */
  readonly founderSetId: string
  /** 'YYYY-MM'; '' = the current month. */
  readonly registrationMonth: string
  readonly orders: readonly OrderLineDraft[]
  readonly partners: readonly PartnerDraft[]
  /** Prospective partner's name or company, only for the PDF sheet (D-028). Tab only, never on the device. */
  readonly prospectName?: string
  /** Fast Track plan (PF-10, D-030): length in months (2–4), 0 or missing = no plan. */
  readonly planMonths?: number
  /** Level whose points every new partner of the plan brings (default 1). */
  readonly planPartnerLevel?: PartnerLevel
  /** New-partner promotion (D-034): only sometimes, Business Booster only. */
  readonly promo?: boolean
  /** Products given away by the promotion, one entry per unit (product ids). No points. */
  readonly promoGifts?: readonly string[]
}

export function initialOrdersData(): OrdersData {
  return { mode: 'prospect', modality: 'businessBooster', founderSetId: '', registrationMonth: '', orders: [], partners: [] }
}

export function isEmptyOrdersData(data: OrdersData): boolean {
  return data.orders.length === 0 && data.partners.length === 0 && data.founderSetId === '' && data.registrationMonth === '' && !data.prospectName && !data.planMonths && !data.promo && !data.promoGifts?.length
}

const isString = (value: unknown): value is string => typeof value === 'string'

export function isOrdersData(value: unknown): value is OrdersData {
  if (typeof value !== 'object' || value === null) return false
  const data = value as Record<string, unknown>
  return (
    (ORDER_MODES as readonly unknown[]).includes(data.mode) &&
    (data.modality === 'basic' || data.modality === 'businessBooster') &&
    isString(data.founderSetId) &&
    isString(data.registrationMonth) &&
    (data.prospectName === undefined || isString(data.prospectName)) &&
    (data.planMonths === undefined || [0, 2, 3, 4].includes(data.planMonths as number)) &&
    (data.planPartnerLevel === undefined || (PARTNER_LEVELS as readonly unknown[]).includes(data.planPartnerLevel)) &&
    (data.promo === undefined || typeof data.promo === 'boolean') &&
    (data.promoGifts === undefined || (Array.isArray(data.promoGifts) && data.promoGifts.every(isString))) &&
    Array.isArray(data.orders) &&
    data.orders.every((line: unknown) => {
      const l = line as Record<string, unknown> | null
      return typeof l === 'object' && l !== null && isString(l.id) && isString(l.productId) && isString(l.quantity)
    }) &&
    Array.isArray(data.partners) &&
    data.partners.every((partner: unknown) => {
      const p = partner as Record<string, unknown> | null
      return typeof p === 'object' && p !== null && isString(p.id) && (PARTNER_LEVELS as readonly unknown[]).includes(p.level)
    })
  )
}

/** Whole, non-negative quantity; '' → 0; anything else → null. */
export function parseQuantity(raw: string): number | null {
  const text = raw.trim()
  if (text === '') return 0
  const value = Number(text)
  return Number.isInteger(value) && value >= 0 ? value : null
}

export interface ParsedOrders {
  readonly orders: readonly OrderLine[]
  readonly partners: readonly PartnerLevel[]
  /** Line IDs with an invalid quantity. */
  readonly invalid: readonly string[]
}

export function parseOrdersData(data: OrdersData): ParsedOrders {
  const invalid: string[] = []
  const orders = data.orders.flatMap((line) => {
    const quantity = parseQuantity(line.quantity)
    if (quantity === null) invalid.push(line.id)
    return findProduct(line.productId) ? [{ productId: line.productId, quantity: quantity ?? 0 }] : []
  })
  return { orders, partners: data.partners.map((p) => p.level), invalid }
}

export function newDraftId(): string {
  return globalThis.crypto?.randomUUID?.() ?? `id-${Date.now()}-${Math.random().toString(36).slice(2)}`
}

