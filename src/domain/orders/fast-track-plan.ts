import { computeCommission, computeVolumes, levelDefinition, PLANS, type CommissionInput, type CommissionResult, type Market, type TargetLevel } from '../commission'
import { teamMeasureValue } from '../commission/volumes'
import { fastTrackMonth, type FastTrackMonth } from './fast-track'
import { partnerPoints as levelPoints } from './simulate'

/**
 * Fast Track plan (PF-10, D-030): «what to do month by month» for a new Business Booster partner
 * who brings in one new direct partner every calendar month, starting in her own registration
 * month. Each new partner counts as active from her own first statement month (M+1, BR-23), so
 * in Fast Track month k there are k active partners. The plan lasts 2 to 4 months (PO: no further,
 * so the person is not overwhelmed): level 3 every month and level 4 in the last one (BR-24:
 * 3 + 1 partner = 200 €, 4 + 2 partners = 2,000 €). Month 1 is the simulated first statement (the
 * example orders); for the other months the plan gives the lowest CT that reaches the month's
 * level with that team (BR-07). Every new partner is assumed to bring the same points every
 * month: an editable assumption (Provisional decision, D-030).
 */
export const FAST_TRACK_PLAN_LENGTHS = [2, 3, 4] as const
export const DEFAULT_FAST_TRACK_PLAN_LENGTH = 4
export const PLAN_LEVEL = 3
export const PLAN_FINAL_LEVEL = 4

export interface FastTrackPlanRow {
  /** Fast Track month (1 = first statement month, M+1). */
  readonly month: number
  /** Level the plan aims at this month. */
  readonly targetLevel: number
  /** 1-based number of the partner to bring in this calendar month, if any (partner 1 joins with the registration). */
  readonly joining: number | null
  readonly activePartners: number
  readonly teamVolumes: readonly number[]
  /** Lowest CT that reaches `targetLevel` with this team (whole points). */
  readonly requiredCt: number
  /** CT of the month: the simulated orders in month 1, `requiredCt` afterwards. */
  readonly ct: number
  /** Points still missing to reach `targetLevel` (month 1 only; 0 otherwise). */
  readonly missing: number
  readonly commission: CommissionResult
  readonly fastTrack: FastTrackMonth
}

export interface FastTrackPlan {
  readonly months: number
  readonly rows: readonly FastTrackPlanRow[]
  /** Estimated commissions plus Fast Track bonuses of every month of the plan (EUR). */
  readonly total: number
}

/** Lowest own volume that, with these teams, meets one of the qualification paths of `level`. */
export function requiredOwnVolume(market: Market, level: TargetLevel, teamVolumes: readonly number[]): number {
  const plan = PLANS[market.plan]
  const team = computeVolumes(plan, teamInput(0, teamVolumes))
  const needs = levelDefinition(plan, level).qualification.map((path) => {
    // TT and TT-n grow one for one with the own volume (it is never a «strongest team»).
    const forTeam = path.team ? path.team.min - teamMeasureValue(team, path.team.measure) : 0
    return Math.max(path.own.min, forTeam)
  })
  return Math.ceil(Math.min(...needs))
}

function teamInput(ct: number, teamVolumes: readonly number[]): CommissionInput {
  return { customerTurnover: ct, generationVolumes: teamVolumes.length > 0 ? [teamVolumes.reduce((a, b) => a + b, 0)] : [], teamVolumes }
}

/**
 * @param months plan length, clamped to 2–4.
 * @param partnerPoints points each new partner brings (her VE), the same for all.
 * @param firstMonthCt CT of the simulated first statement (orders + Founder Bonus Set).
 */
export function planFastTrack(market: Market, months: number, partnerPoints: number, firstMonthCt: number): FastTrackPlan {
  const length = Math.min(Math.max(FAST_TRACK_PLAN_LENGTHS[0], Math.trunc(months)), FAST_TRACK_PLAN_LENGTHS.at(-1)!)
  const rows: FastTrackPlanRow[] = []
  for (let month = 1; month <= length; month++) {
    const targetLevel = month === length ? PLAN_FINAL_LEVEL : PLAN_LEVEL
    const teamVolumes = Array.from({ length: month }, () => partnerPoints)
    const requiredCt = requiredOwnVolume(market, targetLevel, teamVolumes)
    const ct = month === 1 ? firstMonthCt : requiredCt
    const commission = computeCommission(teamInput(ct, teamVolumes), market)
    // A partner below level 1 (110 points) is not active (BR-24); her VE stands for her CT here.
    const activePartners = partnerPoints >= levelPoints(market, 1) ? month : 0
    rows.push({
      month,
      targetLevel,
      joining: month < length ? month + 1 : null,
      activePartners,
      teamVolumes,
      requiredCt,
      ct,
      missing: month === 1 ? Math.max(0, Math.ceil((requiredCt - firstMonthCt) * 10) / 10) : 0,
      commission,
      fastTrack: fastTrackMonth(month, commission.level, activePartners),
    })
  }
  const total = rows.reduce((sum, row) => sum + row.commission.amount + row.fastTrack.bonus, 0)
  return { months: length, rows, total: Math.round(total * 100) / 100 }
}
