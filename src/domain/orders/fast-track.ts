/**
 * Fast Track Bonus (EU-ES guideline p. 17–22, BR-24). Only for new partners registered with the
 * Starterset Business Booster; 8 accounting months from the first statement month (M+1, BR-23).
 * Month k requires level k and max(0, k − 2) active direct partners (active = level 1 or more).
 * The bonus is the highest row of the table whose level and active partners are both reached,
 * also above the month's minimum: e.g. month 1 with level 2 (or level 3 and no partners) → 100 €
 * (PO confirmation, 2026-12-14). Amounts in EUR (other currencies on p. 17 are not used yet).
 */
export const FAST_TRACK_MONTHS = 8

export const FAST_TRACK_TABLE_EUR = [
  { level: 2, partners: 0, amount: 100 },
  { level: 3, partners: 1, amount: 200 },
  { level: 4, partners: 2, amount: 2000 },
  { level: 5, partners: 3, amount: 3000 },
  { level: 6, partners: 4, amount: 5000 },
  { level: 7, partners: 5, amount: 7500 },
  { level: 8, partners: 6, amount: 10000 },
  { level: 9, partners: 7, amount: 20000 },
  { level: 10, partners: 8, amount: 30000 },
] as const

export interface FastTrackRequirement {
  readonly level: number
  readonly partners: number
}

export function fastTrackRequirement(month: number): FastTrackRequirement {
  return { level: month, partners: Math.max(0, month - 2) }
}

export interface FastTrackMonth {
  readonly month: number
  readonly requirement: FastTrackRequirement
  /** The month's minimum is met (otherwise: out of the program in months 1–4, a wildcard in 5–8). */
  readonly met: boolean
  /** Bonus in EUR (0 when the minimum is not met). */
  readonly bonus: number
  /** The next row of the table above the reached one, if any. */
  readonly next: (typeof FAST_TRACK_TABLE_EUR)[number] | null
}

export function fastTrackMonth(month: number, level: number | null, activePartners: number): FastTrackMonth {
  const requirement = fastTrackRequirement(month)
  const reached = level ?? 0
  const met = reached >= requirement.level && activePartners >= requirement.partners
  const rows = FAST_TRACK_TABLE_EUR.filter((row) => reached >= row.level && activePartners >= row.partners)
  const bonus = met ? Math.max(0, ...rows.map((row) => row.amount)) : 0
  const next = FAST_TRACK_TABLE_EUR.find((row) => row.amount > bonus) ?? null
  return { month, requirement, met, bonus, next }
}
