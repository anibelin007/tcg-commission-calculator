import type { Market } from '../commission'
import { fastTrackMonth } from './fast-track'
import { simulateOrders, type OrderLine, type PartnerLevel } from './simulate'
import { STARTER_SETS, type FounderSet, type StarterSetId } from './starter-sets'

const round2 = (value: number) => Math.round(value * 100) / 100

export interface StarterOutcome {
  readonly starter: StarterSetId
  /** Founder Bonus Set bought with the registration (Business Booster only). */
  readonly founderSet: FounderSet | null
  /** Starter set + Founder Bonus Set. */
  readonly investment: number
  readonly ct: number
  readonly level: number | null
  readonly commission: number
  /** Fast Track bonus of the first statement (0 with the Basic set). */
  readonly fastTrack: number
  /** Estimated first statement: commission + Fast Track bonus. */
  readonly total: number
}

/**
 * The same example (customer orders and active partners) with each starter set, for the first
 * page of the simulation sheet (D-033). Only the Business Booster has the Fast Track (BR-24) and
 * the Founder Bonus Sets (S-18), so the Basic side never has the Founder Bonus Set.
 */
export function compareStarterSets(orders: readonly OrderLine[], founderSet: FounderSet | null, partners: readonly PartnerLevel[], market: Market): Record<StarterSetId, StarterOutcome> {
  const outcome = (starter: StarterSetId): StarterOutcome => {
    const set = STARTER_SETS.find((candidate) => candidate.id === starter)!
    const founder = set.founderSets ? founderSet : null
    const simulation = simulateOrders({ orders, founderSet: founder, partners }, market)
    const fastTrack = set.fastTrack ? fastTrackMonth(1, simulation.result.level, partners.length).bonus : 0
    return {
      starter,
      founderSet: founder,
      investment: round2(set.price + (founder?.price ?? 0)),
      ct: simulation.ct,
      level: simulation.result.level,
      commission: simulation.result.amount,
      fastTrack,
      total: round2(simulation.result.amount + fastTrack),
    }
  }
  return { basic: outcome('basic'), businessBooster: outcome('businessBooster') }
}
