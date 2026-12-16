import { computeCommission, computeVolumes, levelDefinition, PLANS, type CommissionInput, type CommissionResult, type Market, type TargetLevel } from '../commission'
import { teamMeasureValue } from '../commission/volumes'
import { partnerPoints } from './simulate'
import { FAST_TRACK_MONTHS, fastTrackMonth, fastTrackRequirement, type FastTrackMonth, type FastTrackRequirement } from './fast-track'

/**
 * Fast Track plan (PF-10, D-030): a career plan for a new Business Booster partner who brings in
 * one new direct partner every calendar month, starting in her own registration month, up to a
 * target Fast Track month. Each new partner counts as active from her own first statement month
 * (M+1, BR-23), so partner n (joining in calendar month registration + n − 1) is active from
 * Fast Track month n on. For every month the plan works out the lowest CT the new partner would
 * need to reach the month's minimum level (BR-24) with the team she has, through the commission
 * engine (BR-07). Each new partner is assumed to keep the same volume (VE) every month: an
 * explicit, editable assumption (Provisional decision, D-030).
 */
export const FAST_TRACK_PLAN_TARGETS = [2, 3, 4, 5, 6, 7, 8] as const
export const DEFAULT_FAST_TRACK_PLAN_TARGET = 4

export interface FastTrackPlanRow {
  /** Fast Track month (1 = first statement month, M+1). */
  readonly month: number
  readonly requirement: FastTrackRequirement
  /** 1-based number of the partner who joins in this calendar month, if any. */
  readonly joining: number | null
  /** VE of each active direct partner (partners 1…month). */
  readonly teamVolumes: readonly number[]
  /** Partners at level 1 or more (VE of at least 110 points). */
  readonly activePartners: number
  /** Lowest CT that reaches the month's minimum level with this team (whole points). */
  readonly requiredCt: number
  readonly commission: CommissionResult
  readonly fastTrack: FastTrackMonth
}

export interface FastTrackPlan {
  readonly target: number
  readonly rows: readonly FastTrackPlanRow[]
  /** Fast Track bonuses of every month of the plan (EUR). */
  readonly totalBonus: number
}

/** Lowest own volume that, with these teams, meets one of the qualification paths of `level`. */
export function requiredOwnVolume(market: Market, level: TargetLevel, teamVolumes: readonly number[]): number {
  const plan = PLANS[market.plan]
  const team = computeVolumes(plan, { customerTurnover: 0, generationVolumes: teamVolumes.length > 0 ? [teamVolumes.reduce((a, b) => a + b, 0)] : [], teamVolumes })
  const needs = levelDefinition(plan, level).qualification.map((path) => {
    // TT and TT-n grow one for one with the own volume (it is never a «strongest team»).
    const forTeam = path.team ? path.team.min - teamMeasureValue(team, path.team.measure) : 0
    return Math.max(path.own.min, forTeam)
  })
  return Math.ceil(Math.min(...needs))
}

/**
 * @param partnerVolumes VE assumed for each new partner, in joining order; the first `target`
 *   are used (missing ones count as 0, i.e. not active).
 */
export function planFastTrack(market: Market, target: number, partnerVolumes: readonly number[]): FastTrackPlan {
  const months = Math.min(Math.max(1, Math.trunc(target)), FAST_TRACK_MONTHS)
  const rows: FastTrackPlanRow[] = []
  for (let month = 1; month <= months; month++) {
    const requirement = fastTrackRequirement(month)
    const teamVolumes = partnerVolumes.slice(0, month).map((volume) => (volume > 0 ? volume : 0)).filter((volume) => volume > 0)
    const requiredCt = requiredOwnVolume(market, requirement.level as TargetLevel, teamVolumes)
    const input: CommissionInput = {
      customerTurnover: requiredCt,
      generationVolumes: teamVolumes.length > 0 ? [teamVolumes.reduce((a, b) => a + b, 0)] : [],
      teamVolumes,
    }
    const commission = computeCommission(input, market)
    // A partner below level 1 (110 points) is not active (BR-24); her VE stands for her CT here.
    const active = teamVolumes.filter((volume) => volume >= partnerPoints(market, 1)).length
    rows.push({
      month,
      requirement,
      joining: month < months ? month + 1 : null,
      teamVolumes,
      activePartners: active,
      requiredCt,
      commission,
      fastTrack: fastTrackMonth(month, commission.level, active),
    })
  }
  return { target: months, rows, totalBonus: rows.reduce((total, row) => total + row.fastTrack.bonus, 0) }
}
