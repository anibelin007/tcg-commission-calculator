import { describe, expect, it } from 'vitest'
import { findMarket } from '../commission'
import { CAPS_MOVE_ID, FOUR_STEPS_ID, POINTS_TABLE_DATE, PRODUCT_CATEGORIES, PRODUCTS_ES, findProduct } from './catalog-es'
import { fastTrackMonth } from './fast-track'
import { partnerPoints, simulateOrders } from './simulate'
import { FOUNDER_SETS, findFounderSet } from './starter-sets'

const spain = findMarket('ES')!

describe('catalogue ES from ringana-knowledge-base (D-036)', () => {
  it('has unique SKUs, known categories, positive prices and points of zero or more', () => {
    expect(new Set(PRODUCTS_ES.map((p) => p.id)).size).toBe(PRODUCTS_ES.length)
    expect(PRODUCTS_ES.every((p) => (PRODUCT_CATEGORIES as readonly string[]).includes(p.category))).toBe(true)
    expect(PRODUCTS_ES.every((p) => p.price > 0 && p.points >= 0 && p.productId.startsWith('prd-'))).toBe(true)
    expect(POINTS_TABLE_DATE).toMatch(/^\d{4}-\d{2}-\d{2}$/)
  })

  it('still has the products of the quick-add presets', () => {
    expect(findProduct(FOUR_STEPS_ID)?.points).toBeGreaterThan(0)
    expect(findProduct(CAPS_MOVE_ID)?.points).toBeGreaterThan(0)
  })

  it('formats of one product share it (CAPS move and its Set of 3)', () => {
    expect(findProduct('CAV3')?.productId).toBe(findProduct(CAPS_MOVE_ID)?.productId)
  })

  it('every Founder Bonus Set reaches level 1 on its own (S-18)', () => {
    expect(FOUNDER_SETS.every((set) => set.points >= 110)).toBe(true)
  })
})

describe('partnerPoints (D-027)', () => {
  it.each([
    [1, 110],
    [2, 385],
    [3, 825],
  ] as const)('level %d → %d points', (level, points) => {
    expect(partnerPoints(spain, level)).toBe(points)
  })
})

describe('simulateOrders (O-01 to O-03)', () => {
  const orders = [
    { productId: FOUR_STEPS_ID, quantity: 5 },
    { productId: CAPS_MOVE_ID, quantity: 5 },
  ]

  it('O-01: Founder medium + 5 × 4 pasos + 5 × CAPS move → level 2, 243.92 €', () => {
    const sim = simulateOrders({ orders, founderSet: findFounderSet('fresh-medium'), partners: [] }, spain)
    expect(sim.customerRevenue).toBe(995)
    expect(sim.customerPoints).toBe(498)
    expect(sim.ct).toBe(637.2)
    expect(sim.result.level).toBe(2)
    expect(sim.result.amount).toBe(243.92)
  })

  it('O-02: same orders without Founder Bonus Set → 190.63 €', () => {
    const sim = simulateOrders({ orders, partners: [] }, spain)
    expect(sim.result.level).toBe(2)
    expect(sim.result.amount).toBe(190.63)
  })

  it('O-03: two active partners at level 1 add 220 points in generation 1 → 213.87 €', () => {
    const sim = simulateOrders({ orders, partners: [1, 1] }, spain)
    expect(sim.input.generationVolumes).toEqual([220])
    expect(sim.result.level).toBe(2)
    expect(sim.result.amount).toBe(213.87)
  })

  it('ignores unknown products and empty quantities', () => {
    const sim = simulateOrders({ orders: [{ productId: 'nope', quantity: 3 }, { productId: CAPS_MOVE_ID, quantity: 0 }], partners: [] }, spain)
    expect(sim.ct).toBe(0)
    expect(sim.result.level).toBeNull()
  })
})

describe('fastTrackMonth (BR-24)', () => {
  it.each([
    // month, level, partners → met, bonus
    [1, 1, 0, true, 0],
    [1, 2, 0, true, 100],
    [1, 3, 0, true, 100],
    [1, 3, 1, true, 200],
    [1, null, 0, false, 0],
    [2, 2, 0, true, 100],
    [3, 3, 0, false, 0],
    [4, 4, 2, true, 2000],
    [8, 10, 8, true, 30000],
  ] as const)('month %d, level %s, %d partners → met %s, %d €', (month, level, partners, met, bonus) => {
    const result = fastTrackMonth(month, level, partners)
    expect(result.met).toBe(met)
    expect(result.bonus).toBe(bonus)
  })

  it('points to the next row of the table', () => {
    expect(fastTrackMonth(1, 2, 0).next).toMatchObject({ level: 3, partners: 1, amount: 200 })
    expect(fastTrackMonth(1, 1, 0).next).toMatchObject({ level: 2, partners: 0, amount: 100 })
  })
})
