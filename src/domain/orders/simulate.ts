import { computeCommission, levelDefinition, PLANS, type CommissionInput, type CommissionResult, type Market, type TargetLevel } from '../commission'
import { findProduct } from './catalog-es'
import type { FounderSet } from './starter-sets'

export interface OrderLine {
  readonly productId: string
  readonly quantity: number
}

/** Levels a simulated active direct partner can be at (D-027). */
export const PARTNER_LEVELS = [1, 2, 3] as const
export type PartnerLevel = (typeof PARTNER_LEVELS)[number]

/**
 * Points a simulated partner adds to the team: the own-CT minimum of her level without a team
 * (BR-07: 110, 385, 825). Provisional assumption of D-027.
 */
export function partnerPoints(market: Market, level: PartnerLevel): number {
  const path = levelDefinition(PLANS[market.plan], level as TargetLevel).qualification.find((p) => !p.team)
  return path?.own.min ?? 0
}

export interface OrderSimulationInput {
  readonly orders: readonly OrderLine[]
  /** Business Booster only: bought by the new partner, counts in her CT. */
  readonly founderSet?: FounderSet | null
  readonly partners: readonly PartnerLevel[]
}

export interface OrderSimulation {
  /** What the customers pay (EUR, points table prices). */
  readonly customerRevenue: number
  readonly customerPoints: number
  readonly founderPoints: number
  readonly ct: number
  readonly partnerPoints: readonly number[]
  readonly input: CommissionInput
  readonly result: CommissionResult
}

const round2 = (value: number) => Math.round(value * 100) / 100

/**
 * CT from simulated customer orders (+ the Founder Bonus Set), plus simulated active direct
 * partners in generation 1, through the commission engine (PF-06, D-027). Unknown products and
 * non-positive quantities are ignored.
 */
export function simulateOrders(simulation: OrderSimulationInput, market: Market): OrderSimulation {
  let revenue = 0
  let points = 0
  for (const line of simulation.orders) {
    const product = findProduct(line.productId)
    if (!product || !(line.quantity > 0)) continue
    revenue += product.price * line.quantity
    points += product.points * line.quantity
  }
  const founderPoints = simulation.founderSet?.points ?? 0
  const ct = round2(points + founderPoints)
  const legs = simulation.partners.map((level) => partnerPoints(market, level))
  const input: CommissionInput = {
    customerTurnover: ct,
    generationVolumes: legs.length > 0 ? [legs.reduce((a, b) => a + b, 0)] : [],
    teamVolumes: legs,
  }
  return {
    customerRevenue: round2(revenue),
    customerPoints: round2(points),
    founderPoints,
    ct,
    partnerPoints: legs,
    input,
    result: computeCommission(input, market),
  }
}
