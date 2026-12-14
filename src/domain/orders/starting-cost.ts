import type { Market } from '../commission'
import { fastTrackMonth } from './fast-track'
import { simulateOrders } from './simulate'
import type { FounderSet } from './starter-sets'

const round2 = (value: number) => Math.round(value * 100) / 100

export interface StartingCost {
  /** What the new partner pays to start: starter set + Founder Bonus Set (EUR). */
  readonly investment: number
  /** Estimated first-statement earnings: commission + Fast Track (EUR). */
  readonly earnings: number
  /**
   * `investment − earnings`: the estimated final cost of the starting products. Negative when the
   * estimated earnings exceed the investment (D-028).
   */
  readonly finalCost: number
}

export function startingCost(starterPrice: number, founderSet: FounderSet | null, earnings: number): StartingCost {
  const investment = round2(starterPrice + (founderSet?.price ?? 0))
  return { investment, earnings: round2(earnings), finalCost: round2(investment - earnings) }
}

export interface FounderOption extends StartingCost {
  readonly set: FounderSet
  readonly level: number | null
  readonly commission: number
  readonly fastTrack: number
}

/**
 * Each Founder Bonus Set on its own (no customer orders, no partners) in the first statement of a
 * Business Booster registration: its points, level, commission, Fast Track month 1 and final cost
 * (sheet «Compara las opciones de inicio», D-028).
 */
export function founderOption(set: FounderSet, starterPrice: number, market: Market): FounderOption {
  const simulation = simulateOrders({ orders: [], founderSet: set, partners: [] }, market)
  const fastTrack = fastTrackMonth(1, simulation.result.level, 0).bonus
  const commission = simulation.result.amount
  return { set, level: simulation.result.level, commission, fastTrack, ...startingCost(starterPrice, set, commission + fastTrack) }
}
